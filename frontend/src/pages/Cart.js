import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const { token } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (token) {
            fetchCart();
        }
    }, [token]);

    const fetchCart = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/cart', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCartItems(response.data.items || []);
            setTotal(response.data.total || 0);
        } catch (error) {
            console.error('Error fetching cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateQuantity = async (itemId, quantity) => {
        if (quantity <= 0) {
            await removeItem(itemId);
            return;
        }

        try {
            await axios.put(
                `http://localhost:5000/api/cart/${itemId}`,
                { quantity },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchCart();
        } catch (error) {
            console.error('Error updating quantity:', error);
        }
    };

    const removeItem = async (itemId) => {
        try {
            await axios.delete(`http://localhost:5000/api/cart/${itemId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchCart();
        } catch (error) {
            console.error('Error removing item:', error);
        }
    };

    const checkout = async () => {
        try {
            const response = await axios.post('http://localhost:5000/api/orders', {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert(`Order placed successfully! Order ID: ${response.data.orderId}`);
            navigate('/orders');
        } catch (error) {
            console.error('Error checking out:', error);
            alert(error.response?.data?.message || 'Checkout failed');
        }
    };

    if (loading) {
        return <div className="loading">Loading cart...</div>;
    }

    if (cartItems.length === 0) {
        return (
            <div className="container">
                <h1>Your Cart</h1>
                <p>Your cart is empty. <a href="/products">Continue shopping</a></p>
            </div>
        );
    }

    return (
        <div className="container">
            <h1>Your Cart</h1>
            <table className="cart-table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {cartItems.map(item => (
                        <tr key={item.id}>
                            <td>{item.name}</td>
                            <td>₹{parseFloat(item.price).toLocaleString('en-IN')}</td>
                            <td>
                                <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                <span className="qty-number">{item.quantity}</span>
                                <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                            </td>
                            <td>₹{(item.price * item.quantity).toLocaleString('en-IN')}</td>
                            <td>
                                <button className="btn-remove" onClick={() => removeItem(item.id)}>
                                    Remove
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr>
                        <td colSpan="3"><strong>Total</strong></td>
                        <td><strong>₹{total.toLocaleString('en-IN')}</strong></td>
                        <td></td>
                    </tr>
                </tfoot>
            </table>
            <div style={{ marginTop: '20px', textAlign: 'right' }}>
                <button className="btn btn-success" onClick={checkout}>
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
};

export default Cart;