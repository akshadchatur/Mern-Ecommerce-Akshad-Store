import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Checkout() {

    const userId = localStorage.getItem("userId");
    const navigate = useNavigate();

    const [cart, setCart] = useState(null);
    const [address, setAddress] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedAddress, setSelectedAddress] = useState(null);

    useEffect(() => {

        const fetchData = async () => {

            if (!userId) {
                navigate("/login");
                return;
            }

            try {

                const [cartRes, addressRes] = await Promise.all([
                    api.get(`/cart/${userId}`),
                    api.get(`/address/${userId}`)
                ]);

                setCart(cartRes.data);
                setAddress(addressRes.data || []);

                // Auto Select First Address
                if (addressRes.data.length > 0) {
                    setSelectedAddress(addressRes.data[0]);
                }

            } catch (err) {

                console.log(err);

            } finally {

                setLoading(false);
            }
        };

        fetchData();

    }, [userId, navigate]);



    // PLACE ORDER FUNCTION
    const placeOrder = async () => {

        try {

            const res = await api.post("/order/place", {

                userId,

                address: {
                    fullName: selectedAddress.fullName,
                    phone: selectedAddress.phone,
                    addressLine: selectedAddress.addressLine,
                    city: selectedAddress.city,
                    state: selectedAddress.state,
                    pincode: selectedAddress.pincode,
                }
            });

            alert("Order Placed Successfully 🎉");

            // Navigate To Success Page
            navigate(`/order-success/${res.data.order._id}`);

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Order Failed"
            );
        }
    };



    if (loading) {
        return (
            <div className="p-8 text-center text-xl">
                Loading checkout details...
            </div>
        );
    }

    if (!cart || !cart.items || cart.items.length === 0) {

        return (
            <div className="p-8 text-center">

                <h2 className="text-2xl">
                    Your cart is empty
                </h2>

                <button
                    onClick={() => navigate("/")}
                    className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg"
                >
                    Continue Shopping
                </button>

            </div>
        );
    }

    const items = cart.items || [];

    const total = items.reduce((sum, item) => {

        return (
            sum +
            (item.productId?.price || 0) *
            item.quantity
        );

    }, 0);




    return (

        <div className="max-w-4xl mx-auto p-6">

            <h1 className="text-3xl font-bold mb-8">
                Checkout
            </h1>

            <div className="grid md:grid-cols-2 gap-8">

                {/* Address Section */}
                <div>

                    <h2 className="text-2xl font-semibold mb-4">
                        Delivery Address
                    </h2>

                    {
                        address.length > 0 ? (

                            <div className="space-y-4">

                                {
                                    address.map((addr) => (

                                        <div
                                            key={addr._id}
                                            onClick={() => setSelectedAddress(addr)}
                                            className={`border p-4 rounded-xl cursor-pointer ${
                                                selectedAddress?._id === addr._id
                                                    ? "border-green-500 bg-green-50"
                                                    : "border-gray-300"
                                            }`}
                                        >

                                            <p className="font-semibold">
                                                {addr.fullName}
                                            </p>

                                            <p>{addr.phone}</p>

                                            <p>
                                                {addr.addressLine},
                                                {addr.city},
                                                {addr.state} -
                                                {addr.pincode}
                                            </p>

                                        </div>
                                    ))
                                }

                            </div>

                        ) : (

                            <div className="border p-8 text-center rounded-xl">

                                <p>No address found</p>

                                <button
                                    onClick={() => navigate("/checkout/address")}
                                    className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-4"
                                >
                                    + Add Address
                                </button>

                            </div>
                        )
                    }

                </div>



                {/* Order Summary */}
                <div>

                    <h2 className="text-2xl font-semibold mb-4">
                        Order Summary
                    </h2>

                    <div className="border rounded-xl p-6 bg-gray-50">

                        {
                            items.map((item) => (

                                <div
                                    key={item._id}
                                    className="flex justify-between py-3 border-b"
                                >

                                    <div>

                                        <p className="font-medium">
                                            {item.productId?.title}
                                        </p>

                                        <p className="text-sm text-gray-600">
                                            Qty: {item.quantity}
                                        </p>

                                    </div>

                                    <p>
                                        ₹{
                                            (item.productId?.price || 0) *
                                            item.quantity
                                        }
                                    </p>

                                </div>
                            ))
                        }

                        <div className="pt-6 mt-4 border-t">

                            <div className="flex justify-between text-xl font-bold">

                                <span>Total Amount</span>

                                <span>₹{total}</span>

                            </div>

                        </div>

                    </div>



                    <button

                        onClick={placeOrder}

                        disabled={!selectedAddress}

                        className="mt-8 w-full bg-green-600 text-white py-4 text-xl font-semibold rounded-xl disabled:bg-gray-400"
                    >
                        Place Order (Cash on Delivery)
                    </button>

                </div>

            </div>

        </div>
    );
}