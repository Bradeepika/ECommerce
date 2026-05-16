import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
    return (
        <div className="card">
            <img 
                src={product.image_url || 'https://picsum.photos/300/200?random=' + product.id} 
                alt={product.name} 
                className="card-img"
                onError={(e) => {
                    e.target.src = `https://picsum.photos/300/200?random=${product.id}`;
                }}
            />
            <div className="card-body">
                <h3 className="card-title">{product.name}</h3>
                <p>{product.description?.substring(0, 100)}...</p>
                <div className="card-price">₹{parseFloat(product.price).toLocaleString('en-IN')}</div>
                <p>Stock: {product.stock} units</p>
                <button 
                    className="btn btn-primary"
                    onClick={() => onAddToCart(product)}
                    disabled={product.stock === 0}
                >
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;