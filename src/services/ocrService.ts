import { createWorker } from 'tesseract.js';

// Configuration for AI refinement (OpenRouter - DeepSeek R1)
const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || '';

export interface ExtractedData {
    farmerName?: string;
    farmerId?: string;
    items: Array<{
        name: string;
        quantity: number;
        price: number;
        total: number;
    }>;
    rawText?: string;
    metadata?: {
        storeName?: string;
        date?: string;
        originalLines?: string[];
    };
}

export const processWithAI = async (rawText: string): Promise<ExtractedData> => {
    if (!OPENROUTER_API_KEY) {
        throw new Error('OpenRouter API Key is not configured');
    }

    const url = "https://openrouter.ai/api/v1/chat/completions";

    const prompt = `
    Eres un experto en extracción de datos de recibos agrícolas en Perú. 
    Analiza este texto de OCR y devuelve un objeto JSON estructurado. 
    REGLAS ESTRICTAS:
    1. Identifica al agricultor (farmerName) y su identificación (farmerId).
    2. Identifica solo los productos vendidos en 'items'.
    3. Para cada ítem, extrae: name, quantity, price (precio unitario), total.
    4. Ignora IGV, descuentos, subtotales, información de la tienda, direcciones y teléfonos.
    5. Si falta el precio unitario pero tienes cantidad y total, calcúlalo.
    6. Formato de respuesta: DEVUELVE ÚNICAMENTE EL OBJETO JSON, sin explicaciones ni markdown.

    OCR TEXT:
    ${rawText}
    `;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
                'HTTP-Referer': 'http://192.168.18.146:5173/',
                'X-Title': 'Chakra Link'
            },
            body: JSON.stringify({
                "model": "meta-llama/llama-3.3-70b-instruct:free",
                // "model": "qwen/qwen3-4b:free", lloro por caracteres
                // "model": "meta-llama/llama-3.2-3b-instruct:free", funcional
                "messages": [
                    { "role": "user", "content": prompt }
                ],
                // "response_format": { "type": "json_object" }
            })
        });

        const data = await response.json();

        const textResponse = data.choices[0].message.content;

        // Clean possible markdown backticks if the model returns them despite instructions
        const cleanJson = textResponse.replace(/```json|```/gi, '').trim();
        const extracted = JSON.parse(cleanJson);

        console.log({ data, textResponse, cleanJson, extracted });
        return {
            ...extracted,
            rawText
        };
    } catch (error) {
        console.error('AI Processing Error:', error);
        throw error;
    }
};

export const processImageOCR = async (imageFile: File | string, useAI = true): Promise<ExtractedData> => {
    const worker = await createWorker('spa');

    try {
        const { data: { text } } = await worker.recognize(imageFile);
        console.log('OCR Raw Result:', text);

        let extracted: ExtractedData;

        if (useAI && OPENROUTER_API_KEY) {
            try {
                console.log('Refinando con DeepSeek R1 (OpenRouter)...');
                extracted = await processWithAI(text);
                console.log('llega:', { extracted });
            } catch (err) {
                console.warn('AI Refinement failed, falling back to local patterns:', err);
                extracted = parseOCRText(text);
            }
        } else {
            extracted = parseOCRText(text);
        }
        extracted.rawText = text;

        await worker.terminate();
        return extracted;
    } catch (error) {
        console.error('OCR Error:', error);
        await worker.terminate();
        throw error;
    }
};

const parseOCRText = (text: string): ExtractedData => {
    // Normalize text: fix common OCR misreads
    const normalizedText = text
        .replace(/[9$§]\/\s*/g, 'S/ ') // Fix currency symbols
        .replace(/SÍ\s*/g, 'S/ ')
        .replace(/c\/u/gi, 'c/u')
        .replace(/(\d+)\s*([Ll])\s*/g, '$1L ') // Fix volumes like 1L
        .replace(/(\d+)\s*[Kk][Gg]\s*/g, '$1kg ');

    const lines = normalizedText.split('\n').map(l => l.trim()).filter(l => l.length > 2);
    const data: ExtractedData = {
        items: [],
        metadata: {
            originalLines: lines
        }
    };

    // Metadata patterns
    const metaPatterns = {
        store: /(?:AGRO-CENTRO|TIENDA|COMERCIAL|BODEGA|CENTRO|AGROINSUMOS|AGRO-NUTRITION)[:"\s]*([^"RUC\n]+)/i,
        ruc: /(?:RUC|DNI|DOC|DOCUMENTO)[:\s]*(\d+)/i,
        client: /(?:CLIENTE|NOMBRE|SEÑOR\(ES\))[:\s]*([A-ZÁÉÍÓÚÑ.\s]+)/i,
        date: /(?:FECHA)[:\s]*(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})/i,
    };

    // Words that indicate a line is NOT an item
    const ignoreList = [
        'TOTAL', 'SUBTOTAL', 'GRACIAS', 'DIRECCION', 'DIRECCIÓN', 'TELEFONO', 'TELÉFONO',
        'RUC', 'SUNAT', 'BOLETA', 'PENDIENTE', 'DEUDA', 'DETALLE', 'PRODUCTOS',
        'FECHA', 'CLIENTE', 'DNI', 'DOC', 'Nº', 'N?', 'PEDIDO', 'GUIA', 'REMISIÓN',
        'AV.', 'CALLE', 'JR.', 'PSJ.', 'DISTRITO', 'PROVINCIA', 'DEPARTAMENTO', 'S/N',
        'CORREO', 'EMAIL', '@', 'WWW.', '.COM', '.PE'
    ];

    lines.forEach(line => {
        let isMeta = false;

        // Extract Meta info
        Object.entries(metaPatterns).forEach(([key, pattern]) => {
            const match = line.match(pattern);
            if (match) {
                if (key === 'ruc' && !data.farmerId) data.farmerId = match[1];
                if (key === 'client' && !data.farmerName) data.farmerName = match[1].trim();
                if (key === 'store' && !data.metadata!.storeName) data.metadata!.storeName = match[1].trim();
                if (key === 'date' && !data.metadata!.date) data.metadata!.date = match[1];
                isMeta = true;
            }
        });

        // Skip lines that are metadata or obviously not items
        const upperLine = line.toUpperCase();
        const hasAddressParts = /(?:AV\.|CALLE|JR\.|PSJ\.|DISTRITO|S\/N|URB\.)/i.test(upperLine);
        const hasContactParts = /(?:TEL|CEL|CORREO|EMAIL|WWW\.|\.COM)/i.test(upperLine);

        if (isMeta || hasAddressParts || hasContactParts || ignoreList.some(word => upperLine.includes(word))) {
            return;
        }

        // Clean noise at the start (e.g., *, MA, e, á, -)
        const cleanLine = line.replace(/^[^\w\d]+/, '').trim();
        if (cleanLine.length < 5) return;

        // Strategy A: Find numbers at the end of the line (Total and Unit Price)
        // Matches things like "... 110.00 220.00" or "... 110.00 -- 220.00"
        const priceMatches = cleanLine.match(/(\d+(?:\.\d+)?)\s*[\-\s—\_]*\s*(\d+(?:\.\d+)?)$/);

        if (priceMatches) {
            const unitPrice = parseFloat(priceMatches[1]);
            const total = parseFloat(priceMatches[2]);
            const remaining = cleanLine.substring(0, cleanLine.length - priceMatches[0].length).trim();

            // For Strategy A to be valid as an item, the name should be relatively long
            // and we should find a quantity or have a reasonable price relationship
            const qtyMatch = remaining.match(/^(\d{1,3})\b/);
            const quantity = qtyMatch ? parseInt(qtyMatch[1]) : (unitPrice > 0 && total >= unitPrice ? Math.round(total / unitPrice) : 0);
            const name = remaining.replace(/^(\d{1,3})\b/, '').trim();

            // Validate item: name must be more than 4 chars and price/total/qty plausible
            if (name.length > 4 && total > 0 && quantity > 0) {
                data.items.push({ name, quantity, price: unitPrice, total });
                return;
            }
        }

        // Strategy B: Format with Unit Price in parentheses
        // Example: "02 sacos de Urea ... (S/ 109.00 c/u) ... S/ 218.00"
        const parenMatch = cleanLine.match(/(\d+)?\s*(.+?)\(?S?\/?\s*(\d+(?:\.\d+)?)\s*c\/u\)?.*S?\/?\s*(\d+(?:\.\d+)?)$/i);
        if (parenMatch) {
            const total = parseFloat(parenMatch[4]);
            const unitPrice = parseFloat(parenMatch[3]);
            const quantity = parenMatch[1] ? parseInt(parenMatch[1]) : (unitPrice > 0 ? Math.round(total / unitPrice) : 1);
            const name = parenMatch[2].trim();

            if (name.length > 2) {
                data.items.push({ name, quantity: quantity || 1, price: unitPrice, total });
                return;
            }
        }

        // Strategy C: Simple line with one price at the end
        // Example: "SEMILLA PAPA UNICA 5.50" or "Item 100.00"
        const simplePriceMatch = cleanLine.match(/(?:S\/)?\s*(\d+(?:\.\d+)?)$/);
        if (simplePriceMatch) {
            const total = parseFloat(simplePriceMatch[1]);
            const remaining = cleanLine.substring(0, cleanLine.length - simplePriceMatch[0].length).trim();
            const qtyMatch = remaining.match(/^(\d{1,3})\b/);
            const quantity = qtyMatch ? parseInt(qtyMatch[1]) : 1;
            const name = remaining.replace(/^(\d{1,3})\b/, '').trim();

            if (name.length > 2 && total > 0) {
                data.items.push({ name, quantity, price: total / quantity, total });
            }
        }
    });

    // Final cleanup of item names from volume/unit noise
    data.items = data.items.map((item: any) => ({
        ...item,
        name: item.name
            .replace(/^(?:unidad de|sacos de|litros de|fco|latas de|kg de|unidades de|unid\.|pza\.)\s+/i, '')
            .replace(/\s*[.\s—\-_]+$/, '') // remove trailer noise
            .trim()
    }));

    return data;
};
