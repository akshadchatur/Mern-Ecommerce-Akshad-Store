import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";

export default function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadProduct = async () => {
        try {
            const res = await api.get(`/products/${id}`);
            setProduct(res.data);
            setError(null);
        } catch (err) {
            console.error("Fetch Error:", err.response?.data || err.message);
            setError("Product not found");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) loadProduct();
    }, [id]);

    if (loading) {
        return <div className="text-center py-20 text-xl">Loading product details...</div>;
    }

    if (error || !product) {
        return (
            <div className="text-center py-20 min-h-[60vh]">
                <h2 className="text-3xl font-bold text-red-600 mb-4">Product Not Found</h2>
                <p className="text-gray-600 mb-6">ID: {id}</p>
                <Link
                    to="/"
                    className="inline-block px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
                >
                    ← Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <Link to="/" className="text-blue-600 mb-8 inline-block hover:underline">
                ← Back to All Products
            </Link>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Image */}
                <div className="bg-white border rounded-2xl p-8">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-full max-h-[450px] object-contain"
                    />
                </div>

                {/* Info */}
                <div className="flex flex-col">
                    <h1 className="text-4xl font-bold text-gray-900">{product.title}</h1>
                    <p className="text-4xl font-bold text-green-600 mt-6">${product.price}</p>

                    {product.category && (
                        <span className="mt-4 inline-block bg-gray-100 text-gray-700 px-5 py-2 rounded-full w-fit">
                            {product.category}
                        </span>
                    )}

                    <div className="mt-8">
                        <h3 className="font-semibold text-lg mb-3">Description</h3>
                        <p className="text-gray-600 leading-relaxed">
                            {product.description || "No description available."}
                        </p>
                    </div>

                    <button className="mt-auto mt-12 w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg rounded-2xl transition">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}