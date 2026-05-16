import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

function Checkout() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { token } = useAuth();
    const navigate = useNavigate();

    const handlePlaceOrder = async () => {
        setLoading(true);
        setError('');
        
        try {
            const response = await axios.post('http://localhost:5000/api/orders');
            alert(`Order placed successfully! Order ID: ${response.data.orderId}`);
            navigate('/orders');
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div style={{ maxWidth: '600px', margin: '50px auto' }}>
                <div className="card">
                    <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Checkout</h2>
                    {error && <div className="alert alert-error">{error}</div>}
                    <div style={{ marginBottom: '20px' }}>
                        <h3>Order Summary</h3>
                        <p>Please review your order before placing it.</p>
                        <p>Your order will be processed and shipped within 3-5 business days.</p>
                    </div>
                    <button 
                        onClick={handlePlaceOrder} 
                        className="btn btn-success" 
                        style={{ width: '100%' }}
                        disabled={loading}
                    >
                        {loading ? 'Placing Order...' : 'Place Order'}
                    </button>
                    <button 
                        onClick={() => navigate('/cart')} 
                        className="btn btn-secondary" 
                        style={{ width: '100%', marginTop: '10px', background: '#6c757d', color: 'white' }}
                    >
                        Back to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Checkout;