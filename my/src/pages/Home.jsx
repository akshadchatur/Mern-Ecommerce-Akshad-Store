import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Home() {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Load Products
    const loadProducts = async () => {

        setLoading(true);
        setError(null);

        try {

            const res = await api.get(
                `/products?search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`
            );

            const data = res.data;

            // Safe array handling
            if (Array.isArray(data)) {
                setProducts(data);

            } else if (data && Array.isArray(data.products)) {
                setProducts(data.products);

            } else {
                setProducts([]);
            }

        } catch (err) {

            console.error("Error loading products:", err);

            setError("Failed to load products");

            setProducts([]);

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, [search, category]);

    // Add To Cart
    // Add To Cart - Improved Version
const addToCart = async (productId) => {

    const userId = localStorage.getItem("userId");

    if (!userId) {
        alert("Please login first to add items to cart");
        return;
    }

    try {
        const response = await api.post("/cart/add", {
            userId,
            productId
        });

        alert("✅ Product added to cart successfully!");
        
        // Update Navbar count
        window.dispatchEvent(new Event("cartUpdated"));

    } catch (error) {
        console.error("Add to cart error:", error.response?.data || error);
        
        const errorMsg = error.response?.data?.message || "Failed to add product";
        alert("❌ " + errorMsg);
    }
};

    return (

        <div className="p-6">

            {/* Search + Filter */}
            <div className="mb-6 flex flex-col sm:flex-row gap-4">

                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-1/2"
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">All Categories</option>
                    <option value="Laptops">Laptops</option>
                    <option value="Mobiles">Mobiles</option>
                    <option value="Tablets">Tablets</option>
                </select>

            </div>

            {/* Loading */}
            {loading && (
                <div className="text-center py-10">
                    Loading products...
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="text-red-500 text-center py-4">
                    {error}
                </div>
            )}

            {/* Product Grid */}
            {!loading && !error && (

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                    {products.map((product) => (

                        <div
                            key={product._id}
                            className="border border-gray-200 rounded-xl p-4 flex flex-col items-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >

                            {/* Product Details */}
                            <Link
                                to={`/products/${product._id}`}
                                className="w-full flex flex-col items-center"
                            >

                                <img
                                    src={product.image || "/placeholder.jpg"}
                                    alt={product.title}
                                    className="w-full h-40 object-contain bg-white rounded-lg mb-4"
                                />

                                <h2 className="mt-2 font-semibold text-lg text-center line-clamp-2">
                                    {product.title}
                                </h2>

                                <p className="text-gray-600 font-medium mt-1">
                                    ₹{product.price}
                                </p>

                            </Link>

                            {/* Add To Cart Button */}
                            <button
                                onClick={() => addToCart(product._id)}
                                className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
                            >
                                🛒 Add To Cart
                            </button>

                        </div>

                    ))}

                </div>

            )}

            {/* No Products */}
            {!loading && !error && products.length === 0 && (

                <div className="text-center py-12 text-gray-500 text-lg">
                    No products found
                </div>

            )}

        </div>
    );
}