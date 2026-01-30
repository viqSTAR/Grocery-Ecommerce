import { Product, Category } from '../types';

export const categories: Category[] = [
    {
        id: '1',
        name: 'Fresh Fruits',
        slug: 'fruits',
        image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=800&q=80',
        productCount: 24,
        description: 'Hand-picked fresh fruits from local farms'
    },
    {
        id: '2',
        name: 'Organic Vegetables',
        slug: 'vegetables',
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80',
        productCount: 32,
        description: 'Farm-fresh organic vegetables daily'
    },
    {
        id: '3',
        name: 'Premium Meat',
        slug: 'meat',
        image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800&q=80',
        productCount: 18,
        description: 'Quality cuts from trusted suppliers'
    }
];

export const products: Product[] = [
    // Fruits
    {
        id: 'f1',
        name: 'Red Apples',
        category: 'fruits',
        price: 180,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&q=80',
        description: 'Crisp and sweet red apples, perfect for snacking or baking.',
        inStock: true,
        isNew: true,
        rating: 4.8,
        reviews: 124
    },
    {
        id: 'f2',
        name: 'Bananas',
        category: 'fruits',
        price: 45,
        unit: 'dozen',
        image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&q=80',
        description: 'Fresh yellow bananas, rich in potassium and naturally sweet.',
        inStock: true,
        rating: 4.6,
        reviews: 89
    },
    {
        id: 'f3',
        name: 'Strawberries',
        category: 'fruits',
        price: 320,
        unit: '250g',
        image: 'https://images.unsplash.com/photo-1518635017498-87f514b751ba?w=600&q=80',
        description: 'Sweet and juicy strawberries, perfect for desserts.',
        inStock: true,
        isNew: true,
        rating: 4.9,
        reviews: 156
    },
    {
        id: 'f4',
        name: 'Oranges',
        category: 'fruits',
        price: 80,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=600&q=80',
        description: 'Juicy navel oranges, packed with vitamin C.',
        inStock: true,
        rating: 4.7,
        reviews: 98
    },
    {
        id: 'f5',
        name: 'Alphonso Mangoes',
        category: 'fruits',
        price: 450,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&q=80',
        description: 'Sweet Alphonso mangoes, the king of fruits.',
        inStock: true,
        discount: 15,
        rating: 4.9,
        reviews: 203
    },
    {
        id: 'f6',
        name: 'Grapes',
        category: 'fruits',
        price: 120,
        unit: '500g',
        image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=600&q=80',
        description: 'Seedless green grapes, crisp and refreshing.',
        inStock: true,
        rating: 4.5,
        reviews: 67
    },
    {
        id: 'f7',
        name: 'Pomegranate',
        category: 'fruits',
        price: 160,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1541344999736-83eca272f6fc?w=600&q=80',
        description: 'Fresh pomegranates with ruby red seeds.',
        inStock: true,
        rating: 4.7,
        reviews: 82
    },
    {
        id: 'f8',
        name: 'Papaya',
        category: 'fruits',
        price: 60,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=600&q=80',
        description: 'Ripe papaya, great for digestion and health.',
        inStock: true,
        discount: 10,
        rating: 4.4,
        reviews: 56
    },
    // Vegetables
    {
        id: 'v1',
        name: 'Broccoli',
        category: 'vegetables',
        price: 85,
        unit: '500g',
        image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80',
        description: 'Fresh green broccoli, packed with nutrients.',
        inStock: true,
        isNew: true,
        rating: 4.5,
        reviews: 56
    },
    {
        id: 'v2',
        name: 'Carrots',
        category: 'vegetables',
        price: 45,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&q=80',
        description: 'Sweet and crunchy organic carrots.',
        inStock: true,
        rating: 4.6,
        reviews: 89
    },
    {
        id: 'v3',
        name: 'Tomatoes',
        category: 'vegetables',
        price: 35,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&q=80',
        description: 'Vine-ripened tomatoes, perfect for salads and cooking.',
        inStock: true,
        rating: 4.7,
        reviews: 134
    },
    {
        id: 'v4',
        name: 'Spinach',
        category: 'vegetables',
        price: 30,
        unit: 'bunch',
        image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&q=80',
        description: 'Fresh baby spinach leaves, rich in iron.',
        inStock: true,
        rating: 4.4,
        reviews: 45
    },
    {
        id: 'v5',
        name: 'Bell Peppers',
        category: 'vegetables',
        price: 150,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600&q=80',
        description: 'Colorful bell peppers, sweet and crunchy.',
        inStock: true,
        discount: 10,
        rating: 4.6,
        reviews: 78
    },
    {
        id: 'v6',
        name: 'Potatoes',
        category: 'vegetables',
        price: 30,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1518977676601-b53f82bed630?w=600&q=80',
        description: 'Fresh potatoes, perfect for curries and fries.',
        inStock: true,
        rating: 4.5,
        reviews: 112
    },
    {
        id: 'v7',
        name: 'Onions',
        category: 'vegetables',
        price: 35,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&q=80',
        description: 'Fresh red onions, essential for Indian cooking.',
        inStock: true,
        rating: 4.6,
        reviews: 98
    },
    {
        id: 'v8',
        name: 'Cauliflower',
        category: 'vegetables',
        price: 40,
        unit: 'piece',
        image: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=600&q=80',
        description: 'Fresh white cauliflower, great for gobhi dishes.',
        inStock: true,
        isNew: true,
        rating: 4.5,
        reviews: 67
    },
    // Meat
    {
        id: 'm1',
        name: 'Chicken Breast',
        category: 'meat',
        price: 280,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&q=80',
        description: 'Boneless, skinless chicken breast, lean and versatile.',
        inStock: true,
        isNew: true,
        rating: 4.8,
        reviews: 234
    },
    {
        id: 'm2',
        name: 'Mutton Curry Cut',
        category: 'meat',
        price: 680,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=600&q=80',
        description: 'Premium mutton curry cut, perfect for biryani.',
        inStock: true,
        rating: 4.9,
        reviews: 178
    },
    {
        id: 'm3',
        name: 'Fish - Rohu',
        category: 'meat',
        price: 220,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80',
        description: 'Fresh Rohu fish, perfect for Bengali fish curry.',
        inStock: true,
        rating: 4.8,
        reviews: 145
    },
    {
        id: 'm4',
        name: 'Chicken Whole',
        category: 'meat',
        price: 220,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=600&q=80',
        description: 'Whole dressed chicken, farm fresh.',
        inStock: true,
        discount: 15,
        rating: 4.6,
        reviews: 89
    },
    {
        id: 'm5',
        name: 'Keema (Minced Meat)',
        category: 'meat',
        price: 350,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1602470520998-f4a52199b0dc?w=600&q=80',
        description: 'Fresh minced mutton, perfect for keema matar.',
        inStock: true,
        rating: 4.7,
        reviews: 267
    },
    {
        id: 'm6',
        name: 'Prawns',
        category: 'meat',
        price: 450,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&q=80',
        description: 'Fresh tiger prawns, cleaned and deveined.',
        inStock: true,
        isNew: true,
        rating: 4.8,
        reviews: 134
    }
];

export const getProductsByCategory = (category: string): Product[] => {
    return products.filter(p => p.category === category);
};

export const getProductById = (id: string): Product | undefined => {
    return products.find(p => p.id === id);
};

export const getFeaturedProducts = (): Product[] => {
    return products.filter(p => p.isNew || p.discount).slice(0, 8);
};

export const getBestSellers = (): Product[] => {
    return products.filter(p => p.reviews > 100).slice(0, 4);
};
