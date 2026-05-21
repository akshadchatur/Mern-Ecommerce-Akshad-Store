import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authroutes.js';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from "./routes/cartRoutes.js";
import addressRoutes from './routes/addressRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

dotenv.config();

const app = express();


// ✅ CORS must be early
app.use(cors({
  origin: 'http://localhost:5173', // or "*" for testing
  credentials: true
}));

app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use("/api/cart", cartRoutes);
app.use('/api/address', addressRoutes);
app.use('/api/order', orderRoutes);

app.get('/', (req, res) => {
    res.send('API is running...');
});

const startServer = async () => {
    try {
        await connectDB();
        app.listen(5001, () => {
            console.log('Server is running on port 5001');
        });
    } catch (err) {
        console.error("Failed to start server:", err);
    }
};

startServer();