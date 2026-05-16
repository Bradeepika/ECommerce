const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware - Make sure CORS is properly configured
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

// Test route
app.get('/', (req, res) => {
    res.json({ 
        message: 'E-commerce API is running!',
        endpoints: {
            auth: '/api/auth',
            products: '/api/products',
            cart: '/api/cart',
            orders: '/api/orders'
        }
    });
});

// Database test route
app.get('/api/test-db', async (req, res) => {
    try {
        const db = require('./config/db');
        const [result] = await db.query('SELECT 1 as test');
        res.json({ success: true, message: 'Database connected!', result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📋 Available endpoints:`);
    console.log(`   POST   /api/auth/register - Register new user`);
    console.log(`   POST   /api/auth/login    - Login user`);
    console.log(`   GET    /api/products      - Get all products`);
    console.log(`   POST   /api/cart          - Add to cart`);
    console.log(`   GET    /api/orders        - Get orders`);
});