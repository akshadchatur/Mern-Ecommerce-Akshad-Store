import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Cart() {
    const navigate = useNavigate();
    const userId = localStorage.getItem("userId");

    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadCart = async () => {
        if (!userId) {
            setError("Please login to view cart");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            const res = await api.get(`/cart/${userId}`);
            setCart(res.data);
        } catch (err) {
            console.error(err);
            setError("Failed to load cart");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCart();
    }, [userId]);

    const removeItem = async (productId) => {
        try {
            await api.post("/cart/remove", { userId, productId });
            loadCart();
            window.dispatchEvent(new Event("cartUpdated"));
        } catch (error) {
            console.error(error);
        }
    };

    const updateQuantity = async (productId, quantity) => {
        if (quantity < 1) {
            await removeItem(productId);
            return;
        }
        try {
            await api.post("/cart/update", { userId, productId, quantity });
            loadCart();
            window.dispatchEvent(new Event("cartUpdated"));
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading cart...</div>;
    if (error) return <div className="p-8 text-red-600 text-center">{error}</div>;

    const items = cart?.items || [];
    const total = items.reduce((sum, item) => {
        return sum + (item.productId?.price || 0) * (item.quantity || 1);
    }, 0);

    return (
        <div className="max-w-5xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

            {items.length === 0 ? (
                <div className="text-center py-16">
                    <p className="text-2xl text-gray-600">Your cart is empty</p>
                </div>
            ) : (
                <>
                    <div className="space-y-6">
                        {items.map((item) => {
                            const product = item.productId || {};
                            return (
                                <div key={item._id} className="flex items-center justify-between p-6 border rounded-xl bg-white">
                                    <div className="flex items-center gap-6">
                                        <img src={product.image} alt={product.title} className="w-24 h-24 object-contain" />
                                        <div>
                                            <h2 className="text-xl font-semibold">{product.title}</h2>
                                            <p className="text-lg">₹{product.price}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <div className="flex items-center gap-3">
                                            <button onClick={() => updateQuantity(product._id, item.quantity - 1)} className="px-3 py-1 border rounded">-</button>
                                            <span className="text-xl">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(product._id, item.quantity + 1)} className="px-3 py-1 border rounded">+</button>
                                        </div>
                                        <button onClick={() => removeItem(product._id)} className="text-red-600">Remove</button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Total & Checkout Button */}
                    <div className="mt-10 border-t pt-8 text-right">
                        <h2 className="text-3xl font-bold mb-6">Total: ₹{total}</h2>
                        
                        {/* ✅ Proceed to Checkout Button */}
                        <button
                            onClick={() => navigate("/checkout")}
                            className="bg-green-600 hover:bg-green-700 text-white text-xl font-semibold py-4 px-12 rounded-xl w-full sm:w-auto"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}