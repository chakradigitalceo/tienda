import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

export type OrderStatus = 'draft' | 'pending' | 'paid' | 'canceled' | 'expired';

export interface SaleItem {
    id: string;
    name: string;
    quantity: number;
    price: number;
    total: number;
}

export interface Sale {
    id: string;
    farmerName: string;
    farmerId: string;
    items: SaleItem[];
    totalAmount: number;
    status: OrderStatus;
    createdAt: string;
    storeId: string;
}

const PREDEFINED_PRODUCTS = [
    { "name": "Agrostemin 1L", "lastPrice": 155.00 },
    { "name": "Aminol Plus 250ML", "lastPrice": 22.00 },
    { "name": "Enziprom 1L", "lastPrice": 35.00 },
    { "name": "Kipu 500ML", "lastPrice": 30.00 },
    { "name": "Megaminol 1L", "lastPrice": 25.00 },
    { "name": "Megaraiz 1L", "lastPrice": 25.00 },
    { "name": "Stimplex 250ML", "lastPrice": 52.00 },
    { "name": "Eco Vigor Stim 1L", "lastPrice": 59.00 },
    { "name": "Bio-Algamax 1L", "lastPrice": 9.90 },
    { "name": "Ergovit 200ML", "lastPrice": 35.00 },
    { "name": "Brot Start 1L", "lastPrice": 37.00 },
    { "name": "Rizopba 1L", "lastPrice": 41.00 },
    { "name": "Asperwet 1L", "lastPrice": 15.00 },
    { "name": "Megaplant 3 en 1 x 1L", "lastPrice": 35.00 },
    { "name": "Activol 40SG", "lastPrice": 13.00 },
    { "name": "Lannate 40 SP 135Gr", "lastPrice": 24.00 },
    { "name": "Blaze 50 EC 1L", "lastPrice": 71.00 },
    { "name": "Imidacloprid Allfin 1L", "lastPrice": 4.27 },
    { "name": "Malathion 4% PS 1kg", "lastPrice": 3.81 },
    { "name": "Furadan 1kg", "lastPrice": 35.00 },
    { "name": "Tifón 1L", "lastPrice": 42.00 },
    { "name": "Lasser 1L", "lastPrice": 39.00 },
    { "name": "Rayosac 50EC 1L", "lastPrice": 63.00 },
    { "name": "Acetamiprid Oferta", "lastPrice": 9.46 },
    { "name": "Monitor 1L", "lastPrice": 38.00 },
    { "name": "Bio-Splent 70 WP 1kg", "lastPrice": 45.00 },
    { "name": "Biodelta 10 WP 1kg", "lastPrice": 40.00 },
    { "name": "Biokaranya 1L", "lastPrice": 55.00 },
    { "name": "Abamex 1L", "lastPrice": 85.00 },
    { "name": "Jabón Potásico 500cc", "lastPrice": 13.90 },
    { "name": "Amistar Top 1L", "lastPrice": 290.00 },
    { "name": "Amistar Ztra 1L", "lastPrice": 290.00 },
    { "name": "Manzate 200 DF 1kg", "lastPrice": 63.00 },
    { "name": "Antracol 70% PM 1kg", "lastPrice": 66.00 },
    { "name": "Fitoraz 76% 1kg", "lastPrice": 82.00 },
    { "name": "Azufre Agrícola 1kg", "lastPrice": 3.81 },
    { "name": "Action Plus Cu 1L", "lastPrice": 8.85 },
    { "name": "Gracide 720 SL 1L", "lastPrice": 125.00 },
    { "name": "Kory 1L", "lastPrice": 190.00 },
    { "name": "Pythium oligandrum", "lastPrice": 75.00 },
    { "name": "Urea Agrícola 50kg", "lastPrice": 109.00 },
    { "name": "Fosfato Diamónico 50kg", "lastPrice": 180.00 },
    { "name": "Nitrato de Amonio 50kg", "lastPrice": 105.00 },
    { "name": "NPK 20-20-20 Soluble 1kg", "lastPrice": 8.00 },
    { "name": "Glifosato Concentrado 1L", "lastPrice": 28.00 }
];

interface User {
    id: string;
    name: string;
    storeName: string;
}

interface ChakraContextType {
    user: User | null;
    sales: Sale[];
    login: (storeName: string) => void;
    logout: () => void;
    addSale: (sale: Omit<Sale, 'id' | 'createdAt' | 'storeId'>) => Sale;
    updateSaleStatus: (saleId: string, status: OrderStatus) => void;
    activeOrder: Sale | null;
    inventory: { name: string; lastPrice: number }[];
    theme: 'dark' | 'light';
    setTheme: (theme: 'dark' | 'light') => void;
}

const ChakraContext = createContext<ChakraContextType | undefined>(undefined);

export const ChakraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(() => {
        const saved = localStorage.getItem('chakra_user');
        return saved ? JSON.parse(saved) : null;
    });

    const [sales, setSales] = useState<Sale[]>(() => {
        const saved = localStorage.getItem('chakra_sales');
        return saved ? JSON.parse(saved) : [];
    });

    const [theme, setTheme] = useState<'dark' | 'light'>(() => {
        return (localStorage.getItem('chakra_theme') as 'dark' | 'light') || 'dark';
    });

    useEffect(() => {
        localStorage.setItem('chakra_user', JSON.stringify(user));
    }, [user]);

    useEffect(() => {
        localStorage.setItem('chakra_sales', JSON.stringify(sales));
    }, [sales]);

    useEffect(() => {
        localStorage.setItem('chakra_theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const login = (storeName: string) => {
        setUser({
            id: 'store_123',
            name: 'Admin User',
            storeName: storeName || 'Agropecuaria El Valle'
        });
    };

    const logout = () => {
        setUser(null);
    };

    const addSale = (saleData: Omit<Sale, 'id' | 'createdAt' | 'storeId'>) => {
        const newSale: Sale = {
            ...saleData,
            id: `sale_${Date.now()}`,
            createdAt: new Date().toISOString(),
            storeId: user?.id || 'store_123'
        };

        // When a new sale is created, any previous pending sale is canceled
        setSales(prev => [
            newSale,
            ...prev.map(s => s.status === 'pending' ? { ...s, status: 'canceled' as OrderStatus } : s)
        ]);

        return newSale;
    };

    const updateSaleStatus = (saleId: string, status: OrderStatus) => {
        setSales(prev => prev.map(s => s.id === saleId ? { ...s, status } : s));
    };

    const activeOrder = sales.find(s => s.status === 'pending') || null;

    const inventory = useMemo(() => {
        const learned = sales.flatMap(s => s.items)
            .reduce((acc, item) => {
                if (!acc.has(item.name)) acc.set(item.name, item.price);
                return acc;
            }, new Map<string, number>());

        const combined = new Map<string, number>();
        PREDEFINED_PRODUCTS.forEach(p => combined.set(p.name, p.lastPrice));
        learned.forEach((price, name) => combined.set(name, price));

        return Array.from(combined).map(([name, lastPrice]) => ({ name, lastPrice }));
    }, [sales]);

    return (
        <ChakraContext.Provider value={{ user, sales, login, logout, addSale, updateSaleStatus, activeOrder, inventory, theme, setTheme }}>
            {children}
        </ChakraContext.Provider>
    );
};

export const useChakra = () => {
    const context = useContext(ChakraContext);
    if (!context) throw new Error('useChakra must be used within ChakraProvider');
    return context;
};
