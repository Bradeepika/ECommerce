import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { token } = useAuth();

    useEffect(() => {
        if (token) {
            fetchOrders();
        }
    }, [token]);

    const fetchOrders = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/orders', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'pending': return '#ffc107';
            case 'processing': return '#17a2b8';
            case 'shipped': return '#007bff';
            case 'delivered': return '#28a745';
            default: return '#6c757d';
        }
    };

    if (loading) {
        return <div className="loading">Loading orders...</div>;
    }

    if (orders.length === 0) {
        return (
            <div className="container">
                <h1>My Orders</h1>
                <p>You haven't placed any orders yet. <a href="/products">Start shopping</a></p>
            </div>
        );
    }

    return (
        <div className="container">
            <h1>My Orders</h1>
            {orders.map(order => (
                <div key={order.id} className="order-card">
                    <div className="order-header">
                        <h3>Order #{order.id}</h3>
                        <span className="order-date">{new Date(order.created_at).toLocaleDateString('en-IN')}</span>
                    </div>
                    <div className="order-details">
                        <p><strong>Total:</strong> ₹{parseFloat(order.total_amount).toLocaleString('en-IN')}</p>
                        <p><strong>Status:</strong> 
                            <span className="order-status" style={{ backgroundColor: getStatusColor(order.status) }}>
                                {order.status}
                            </span>
                        </p>
                    </div>
                    <h4>Items:</h4>
                    <table className="order-items-table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Quantity</th>
                                <th>Price</th>
                                <th>Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            {order.items?.map(item => (
                                <tr key={item.id}>
                                    <td>{item.name}</td>
                                    <td>{item.quantity}</td>
                                    <td>₹{parseFloat(item.price).toLocaleString('en-IN')}</td>
                                    <td>₹{(item.quantity * item.price).toLocaleString('en-IN')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ))}
        </div>
    );
};

export default Orders;