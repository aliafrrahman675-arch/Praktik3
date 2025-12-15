import React from 'react';
import './ProductList.css';

const ProductItem = ({ product, onAddToCart }) => {
    const { id, name, price, category, image, stock } = product;

    return (
        <div className="product-item">
            <div className="product-image">
                <img src={image} alt={name} />
                {stock === 0 && <div className="out-of-stock">Habis</div>}
            </div>
            
            <div className="product-info">
                <span className="product-category">{category}</span>
                <h3 className="product-name">{name}</h3>
                <p className="product-price">Rp {price.toLocaleString('id-ID')}</p>

                <button 
                    className={`add-to-cart-btn ${stock === 0 ? 'disabled' : ''}`}
                    onClick={() => onAddToCart(product)}
                    disabled={stock === 0}
                >
                    {stock === 0 ? 'Stok Habis' : 'Tambah ke Keranjang'}
                </button>
            </div>
        </div>
    );
};

const ProductList = ({ products, onAddToCart }) => {
    if (!products || products.length === 0) {
        return (
            <div className="product-list-empty">
                <p>Tidak ada produk tersedia</p>
            </div>
        );
    }

    return (
        <div className="product-list">
            <h2>Daftar Produk ({products.length} items)</h2>
            <div className="products-grid">
                {products.map(product => (
                    <ProductItem 
                        key={product.id}
                        product={product}
                        onAddToCart={onAddToCart}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProductList;