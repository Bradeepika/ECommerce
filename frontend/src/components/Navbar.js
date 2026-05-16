import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const cartCount = JSON.parse(localStorage.getItem('cart') || '[]').length;

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    🛒 E-Commerce Store
                </Link>
                <div className="nav-menu">
                    <Link to="/products" className="nav-link">Products</Link>
                    {user && (
                        <>
                            <Link to="/cart" className="nav-link">
                                Cart 
                                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                            </Link>
                            <Link to="/orders" className="nav-link">My Orders</Link>
                            {user.role === 'admin' && (
                                <Link to="/admin" className="nav-link">Admin</Link>
                            )}
                            <span className="user-welcome">Hi, {user.name}</span>
                            <button onClick={handleLogout} className="logout-btn">Logout</button>
                        </>
                    )}
                    {!user && (
                        <>
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/register" className="nav-link register-btn">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;