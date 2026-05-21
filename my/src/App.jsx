import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProductDetails from "./pages/ProductDetails";
import AddProduct from "./admin/Addproduct";
import ProductList from "./admin/ProductList";
import EditProduct from "./admin/EditProduct";
import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";        // ← Make sure this path is correct
import CheckoutAddress from "./pages/CheckoutAddress";
import Checkout from "./pages/Checkout";
import OrderSucess from "./pages/OrderSucess";

function Layout() {
    return (
        <>
            <Navbar />
            <Outlet />
        </>
    );
}

const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            { path: "/", element: <Home /> },
            { path: "/login", element: <Login /> },
            { path: "/signup", element: <Signup /> },
            { path: "/products/:id", element: <ProductDetails /> },
            { path: "/admin/product/add", element: <AddProduct /> },
            { path: "/admin/products", element: <ProductList /> },
            { path: "/admin/edit-product/:id", element: <EditProduct /> },
            { path: "/checkout", element: <Checkout /> },
            { path: "/checkout/address", element: <CheckoutAddress /> },
            { path: "/order-success/:id", element: <OrderSucess /> },
            
            // ✅ ADD THIS LINE
            { path: "/cart", element: <Cart /> },
        ]
    }
]);

export default function App() {
    return <RouterProvider router={router} />;
}