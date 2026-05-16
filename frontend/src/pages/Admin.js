import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const Admin = () => {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [activeTab, setActiveTab] = useState('products');
    const [newProduct, setNewProduct] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        image_url: ''
    });
    const { token, user } = useAuth();

    useEffect(() => {
        if (user?.role === 'admin') {
            fetchProducts();
            fetchOrders();
        }
    }, [user]);

    const fetchProducts = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/products');
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    const fetchOrders = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/orders/admin/all', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/products', {
                ...newProduct,
                price: parseFloat(newProduct.price),
                stock: parseInt(newProduct.stock)
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Product added successfully!');
            setNewProduct({ name: '', description: '', price: '', stock: '', image_url: '' });
            fetchProducts();
        } catch (error) {
            console.error('Error adding product:', error);
            alert('Failed to add product');
        }
    };

    const deleteProduct = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await axios.delete(`http://localhost:5000/api/products/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                alert('Product deleted!');
                fetchProducts();
            } catch (error) {
                console.error('Error deleting product:', error);
                alert('Failed to delete product');
            }
        }
    };

    const updateOrderStatus = async (orderId, status) => {
        try {
            await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, 
                { status },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert(`Order #${orderId} status updated to ${status}`);
            fetchOrders();
        } catch (error) {
            console.error('Error updating order:', error);
            alert('Failed to update order status');
        }
    };

    if (user?.role !== 'admin') {
        return (
            <div className="container">
                <h1>Access Denied</h1>
                <p>You don't have permission to access this page.</p>
            </div>
        );
    }

    return (
        <div className="container">
            <h1>Admin Dashboard</h1>
            <div className="admin-tabs">
                <button onClick={() => setActiveTab('products')} className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}>
                    Manage Products
                </button>
                <button onClick={() => setActiveTab('orders')} className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}>
                    Manage Orders
                </button>
            </div>

            {activeTab === 'products' && (
                <div>
                    <h2>Add New Product</h2>
                    <form onSubmit={handleAddProduct} className="admin-form">
                        <div className="form-row">
                            <input
                                type="text"
                                placeholder="Product Name"
                                value={newProduct.name}
                                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                                required
                            />
                            <input
                                type="number"
                                placeholder="Price (₹)"
                                value={newProduct.price}
                                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                                required
                            />
                            <input
                                type="number"
                                placeholder="Stock"
                                value={newProduct.stock}
                                onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                                required
                            />
                        </div>
                        <textarea
                            placeholder="Description"
                            value={newProduct.description}
                            onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Image URL (optional)"
                            value={newProduct.image_url}
                            onChange={(e) => setNewProduct({...newProduct, image_url: e.target.value})}
                        />
                        <button type="submit" className="btn btn-primary">Add Product</button>
                    </form>

                    <h2>Existing Products</h2>
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Price (₹)</th>
                                <th>Stock</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product.id}>
                                    <td>{product.id}</td>
                                    <td>{product.name}</td>
                                    <td>₹{parseFloat(product.price).toLocaleString('en-IN')}</td>
                                    <td>{product.stock}</td>
                                    <td>
                                        <button onClick={() => deleteProduct(product.id)} className="btn-danger-small">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === 'orders' && (
                <div>
                    <h2>All Orders</h2>
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Total (₹)</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order.id}>
                                    <td>#{order.id}</td>
                                    <td>{order.user_name}</td>
                                    <td>₹{parseFloat(order.total_amount).toLocaleString('en-IN')}</td>
                                    <td>
                                        <span className={`status-badge status-${order.status}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td>{new Date(order.created_at).toLocaleDateString('en-IN')}</td>
                                    <td>
                                        <select onChange={(e) => updateOrderStatus(order.id, e.target.value)} value={order.status}>
                                            <option value="pending">Pending</option>
                                            <option value="processing">Processing</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="delivered">Delivered</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Admin;