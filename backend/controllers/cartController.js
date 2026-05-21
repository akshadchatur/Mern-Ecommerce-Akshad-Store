import Cart from "../models/Cart.js";
import mongoose from "mongoose";

// ===================== ADD TO CART =====================
export const addToCart = async (req, res) => {
    console.log("Request Body:", req.body);   // For debugging

    try {
        let { userId, productId } = req.body;

        if (!userId || !productId) {
            return res.status(400).json({
                message: "userId and productId are required"
            });
        }

        // ✅ IMPORTANT: Validate & Convert to ObjectId
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ message: "Invalid userId format" });
        }
        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({ message: "Invalid productId format" });
        }

        userId = new mongoose.Types.ObjectId(userId);
        productId = new mongoose.Types.ObjectId(productId);

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({
                userId,
                items: [{ productId, quantity: 1 }]
            });
        } else {
            const itemIndex = cart.items.findIndex(
                item => item.productId.toString() === productId.toString()
            );

            if (itemIndex > -1) {
                cart.items[itemIndex].quantity += 1;
            } else {
                cart.items.push({ productId, quantity: 1 });
            }
        }

        await cart.save();

        res.json({
            message: "Product added successfully",
            cart
        });

    } catch (error) {
        console.error("AddToCart Error:", error);
        res.status(500).json({ 
            message: "Server Error",
            error: error.message 
        });
    }
};


// ===================== GET CART =====================
export const getCart = async (req, res) => {
    try {
        const { userId } = req.params;

        if (!userId) {
            return res.status(400).json({ message: "userId is required" });
        }

        // Convert userId to ObjectId for query
        const userObjectId = new mongoose.Types.ObjectId(userId);

        const cart = await Cart.findOne({ userId: userObjectId })
            .populate("items.productId", "title price image");   // Populate specific fields

        if (!cart) {
            return res.json({ items: [] });
        }

        res.json(cart);

    } catch (error) {
        console.error("GetCart Error:", error);
        res.status(500).json({ 
            message: "Server Error",
            error: error.message 
        });
    }
};



// ================= REMOVE FROM CART =================
export const removeFromCart = async (req, res) => {

    try {

        const { userId, productId } = req.body;

        // Find cart
        const cart = await Cart.findOne({ userId });

        if (!cart) {

            return res.status(404).json({
                message: "Cart not found"
            });
        }

        // Remove item
        cart.items = cart.items.filter(
            item => item.productId.toString() !== productId
        );

        await cart.save();

        res.json({
            message: "Product removed successfully",
            cart
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};