import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        < header className="bg-blue-600 text-white py-4 shadow">
            <div className="container mx-auto flex justify-between items-center px-4">
                <h1 className="text-2xl font-bold">MyShop</h1>
                <nav className="space-x-6">
                    <Link to="/" className="hover:text-gray-300">Home</Link>
                    <Link to="/login" className="hover:text-gray-300">Login</Link>
                    <Link to="/products" className="hover:text-gray-300">Products</Link>
                    <Link to="/cart" className="hover:text-gray-300">Cart</Link>
                </nav>

            </div>


        </header>

    );
};

export default Header;