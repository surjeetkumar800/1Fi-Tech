const mongoose = require('mongoose');
const Product = require('./models/Product');
const dotenv = require('dotenv');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/emi_store')
    .then(() => console.log('MongoDB Connected for Seeding'))
    .catch(err => console.log(err));

// Using a small set of reliable Unsplash images regarding technology/phones
const IMAGES = {
    iphone: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=1080&auto=format&fit=crop',
    samsung: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=1080&auto=format&fit=crop',
    pixel: 'https://images.unsplash.com/photo-1612442449529-8813200cf3dc?q=80&w=1080&auto=format&fit=crop', // Generic phone
    oneplus: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=1080&auto=format&fit=crop', // Green phone
    nothing: 'https://images.unsplash.com/photo-1678911820864-e2c567c655d7?q=80&w=1080&auto=format&fit=crop',
    generic_dark: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1080&auto=format&fit=crop',
    generic_light: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?q=80&w=1080&auto=format&fit=crop'
};

const seedData = [
    // 1. Apple iPhone 17 Pro
    {
        title: 'Apple iPhone 17 Pro',
        slug: 'iphone-17-pro',
        description: 'The ultimate iPhone with titanium design and A19 Pro chip.',
        variants: [
            {
                color: 'Natural Titanium',
                storage: '256GB',
                price: 134900,
                mrp: 144900,
                images: [IMAGES.iphone]
            },
            {
                color: 'Blue Titanium',
                storage: '512GB',
                price: 154900,
                mrp: 164900,
                images: [IMAGES.iphone]
            }
        ],
        emiPlans: [
            { months: 3, interestRate: 0, cashback: 7500 },
            { months: 6, interestRate: 0, cashback: 7500 },
            { months: 12, interestRate: 0, cashback: 5000 },
            { months: 24, interestRate: 12, cashback: 0 },
        ],
        features: ['A19 Pro Chip', 'Titanium Design', '48MP Main Camera']
    },
    // 2. Samsung Galaxy S24 Ultra
    {
        title: 'Samsung Galaxy S24 Ultra',
        slug: 'samsung-s24-ultra',
        description: 'Galaxy AI is here. Epic titanium design.',
        variants: [
            {
                color: 'Titanium Grey',
                storage: '256GB',
                price: 129999,
                mrp: 134999,
                images: [IMAGES.samsung]
            },
            {
                color: 'Titanium Violet',
                storage: '512GB',
                price: 139999,
                mrp: 144999,
                images: [IMAGES.samsung]
            }
        ],
        emiPlans: [
            { months: 6, interestRate: 0, cashback: 5000 },
            { months: 9, interestRate: 0, cashback: 5000 },
            { months: 18, interestRate: 12, cashback: 0 }
        ],
        features: ['Galaxy AI', 'S Pen Included', '200MP Camera']
    },
    // 3. OnePlus 12
    {
        title: 'OnePlus 12',
        slug: 'oneplus-12',
        description: 'Smooth beyond belief with Hasselblad camera.',
        variants: [
            {
                color: 'Flowy Emerald',
                storage: '16GB+512GB',
                price: 64999,
                mrp: 69999,
                images: [IMAGES.oneplus]
            }
        ],
        emiPlans: [
            { months: 3, interestRate: 0, cashback: 2000 },
            { months: 6, interestRate: 0, cashback: 2000 }
        ],
        features: ['Snapdragon 8 Gen 3', 'Hasselblad Camera', '100W SuperVOOC']
    },
    // 4. Google Pixel 9 Pro
    {
        title: 'Google Pixel 9 Pro',
        slug: 'pixel-9-pro',
        description: 'The most advanced Pixel yet, with Gemini AI.',
        variants: [
            {
                color: 'Bay Blue',
                storage: '128GB',
                price: 106999,
                mrp: 110000,
                images: [IMAGES.pixel]
            }
        ],
        emiPlans: [
            { months: 6, interestRate: 0, cashback: 10000 },
            { months: 12, interestRate: 0, cashback: 5000 }
        ],
        features: ['Gemini AI', 'Best Take', 'Magic Editor']
    },
    // 5. Xiaomi 14 Ultra
    {
        title: 'Xiaomi 14 Ultra',
        slug: 'xiaomi-14-ultra',
        description: 'Leica Summilux lens for professional photography.',
        variants: [
            {
                color: 'Black',
                storage: '512GB',
                price: 99999,
                mrp: 105000,
                images: [IMAGES.generic_dark]
            }
        ],
        emiPlans: [
            { months: 3, interestRate: 0, cashback: 3000 },
            { months: 9, interestRate: 0, cashback: 3000 }
        ],
        features: ['Leica Quad Camera', 'Snapdragon 8 Gen 3', 'WQHD+ Display']
    },
    // 6. Nothing Phone (3)
    {
        title: 'Nothing Phone (3)',
        slug: 'nothing-phone-3',
        description: 'Iconic Glyph Interface. Pure Instinct.',
        variants: [
            {
                color: 'White',
                storage: '256GB',
                price: 44999,
                mrp: 49999,
                images: [IMAGES.nothing]
            }
        ],
        emiPlans: [
            { months: 3, interestRate: 0, cashback: 1500 },
            { months: 6, interestRate: 0, cashback: 0 }
        ],
        features: ['Glyph Interface', 'Nothing OS 3.0', 'Double 50 MP Camera']
    },
    // 7. Samsung Galaxy Z Fold 6
    {
        title: 'Samsung Galaxy Z Fold 6',
        slug: 'galaxy-z-fold-6',
        description: 'Unfold your world with the lightest Fold yet.',
        variants: [
            {
                color: 'Phantom Black',
                storage: '512GB',
                price: 164999,
                mrp: 169999,
                images: [IMAGES.generic_dark]
            }
        ],
        emiPlans: [
            { months: 12, interestRate: 0, cashback: 12000 },
            { months: 24, interestRate: 9, cashback: 0 }
        ],
        features: ['Unfoldable Display', 'Multitasking Powerhouse', 'S Pen Support']
    },
    // 8. Apple iPhone 16 Plus
    {
        title: 'Apple iPhone 16 Plus',
        slug: 'iphone-16-plus',
        description: 'Big screen. Big battery life.',
        variants: [
            {
                color: 'Pink',
                storage: '128GB',
                price: 89900,
                mrp: 89900,
                images: [IMAGES.iphone]
            }
        ],
        emiPlans: [
            { months: 6, interestRate: 0, cashback: 4000 },
            { months: 9, interestRate: 0, cashback: 0 }
        ],
        features: ['Dynamic Island', 'A18 Chip', '48MP Main Camera']
    },
    // 9. Vivo X100 Pro
    {
        title: 'Vivo X100 Pro',
        slug: 'vivo-x100-pro',
        description: 'Co-engineered with Zeiss for portrait mastery.',
        variants: [
            {
                color: 'Asteroid Black',
                storage: '512GB',
                price: 89999,
                mrp: 94999,
                images: [IMAGES.generic_dark]
            }
        ],
        emiPlans: [
            { months: 6, interestRate: 0, cashback: 8000 },
            { months: 12, interestRate: 11, cashback: 0 }
        ],
        features: ['Zeiss APO Camera', 'Dimensity 9300', 'V3 Chip']
    },
    // 10. Realme GT 6
    {
        title: 'Realme GT 6',
        slug: 'realme-gt-6',
        description: 'Top performer with Snapdragon 8s Gen 3.',
        variants: [
            {
                color: 'Fluid Silver',
                storage: '256GB',
                price: 40999,
                mrp: 44999,
                images: [IMAGES.samsung]
            }
        ],
        emiPlans: [
            { months: 3, interestRate: 0, cashback: 0 },
            { months: 6, interestRate: 0, cashback: 0 }
        ],
        features: ['Snapdragon 8s Gen 3', '6000nit Display', '120W Charging']
    },
    // 11. Motorola Edge 50 Ultra
    {
        title: 'Motorola Edge 50 Ultra',
        slug: 'moto-edge-50-ultra',
        description: 'World\'s first wooden finish phone.',
        variants: [
            {
                color: 'Nordic Wood',
                storage: '512GB',
                price: 59999,
                mrp: 64999,
                images: [IMAGES.generic_light]
            }
        ],
        emiPlans: [
            { months: 6, interestRate: 0, cashback: 2500 }
        ],
        features: ['Real Wood Finish', '125W Charging', 'Pantone Validation']
    },
    // 12. iQOO 12
    {
        title: 'iQOO 12',
        slug: 'iqoo-12',
        description: 'Performance unleashed. BMW M Motorsport edition.',
        variants: [
            {
                color: 'Legend',
                storage: '256GB',
                price: 52999,
                mrp: 57999,
                images: [IMAGES.pixel]
            }
        ],
        emiPlans: [
            { months: 6, interestRate: 0, cashback: 3000 }
        ],
        features: ['Q1 Chip', 'Snapdragon 8 Gen 3', '144Hz Display']
    }
];

const seedDB = async () => {
    try {
        await Product.deleteMany({});
        await Product.insertMany(seedData);
        console.log('Database seeded successfully');
        mongoose.connection.close();
    } catch (err) {
        console.log(err);
        process.exit(1);
    }
};

seedDB();
