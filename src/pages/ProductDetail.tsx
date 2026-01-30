import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { Minus, Plus, ShoppingCart, Heart, Star, Truck, Shield, RotateCcw, ChevronRight } from 'lucide-react';
import { getProductById, getProductsByCategory } from '../data/products';
import ProductCard from '../components/ProductCard/ProductCard';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

export default function ProductDetail() {
    const { id } = useParams<{ id: string }>();
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const { addToCart } = useCart();

    const product = getProductById(id || '');

    if (!product) {
        return (
            <div className="product-not-found">
                <h2>Product not found</h2>
                <p>The product you're looking for doesn't exist.</p>
                <Link to="/" className="btn btn-primary">Back to Home</Link>
            </div>
        );
    }

    const relatedProducts = getProductsByCategory(product.category)
        .filter(p => p.id !== product.id)
        .slice(0, 4);

    const discountedPrice = product.discount
        ? product.price * (1 - product.discount / 100)
        : product.price;

    const handleAddToCart = () => {
        addToCart(product, quantity);
    };

    return (
        <main className="product-detail-page">
            {/* Breadcrumb */}
            <div className="container">
                <nav className="breadcrumb">
                    <Link to="/">Home</Link>
                    <ChevronRight size={16} />
                    <Link to={`/category/${product.category}`}>{product.category}</Link>
                    <ChevronRight size={16} />
                    <span>{product.name}</span>
                </nav>
            </div>

            {/* Product Section */}
            <section className="product-section">
                <div className="container product-grid">
                    {/* Product Images */}
                    <div className="product-gallery">
                        <div className="product-main-image">
                            {product.discount && (
                                <span className="product-discount-badge">-{product.discount}%</span>
                            )}
                            {product.isNew && (
                                <span className="product-new-badge">New</span>
                            )}
                            <img src={product.image} alt={product.name} />
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="product-info">
                        <div className="product-category-tag">{product.category}</div>
                        <h1 className="product-title">{product.name}</h1>

                        <div className="product-rating-row">
                            <div className="product-stars">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={18}
                                        fill={i < Math.floor(product.rating) ? '#f59e0b' : 'none'}
                                        color="#f59e0b"
                                    />
                                ))}
                            </div>
                            <span className="product-rating-text">{product.rating}</span>
                            <span className="product-reviews-text">({product.reviews} reviews)</span>
                        </div>

                        <div className="product-price-row">
                            <span className="product-current-price">₹{discountedPrice.toFixed(0)}</span>
                            {product.discount && (
                                <span className="product-original-price">₹{product.price.toFixed(0)}</span>
                            )}
                            <span className="product-unit">/ {product.unit}</span>
                        </div>

                        <p className="product-description">{product.description}</p>

                        <div className="product-stock">
                            <span className={`stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                                {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
                            </span>
                        </div>

                        <div className="product-actions">
                            <div className="quantity-selector">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                                    <Minus size={18} />
                                </button>
                                <span>{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)}>
                                    <Plus size={18} />
                                </button>
                            </div>

                            <button
                                className="btn btn-primary btn-lg add-cart-btn"
                                onClick={handleAddToCart}
                                disabled={!product.inStock}
                            >
                                <ShoppingCart size={20} />
                                Add to Cart
                            </button>

                            <button
                                className={`wishlist-btn ${isWishlisted ? 'wishlisted' : ''}`}
                                onClick={() => setIsWishlisted(!isWishlisted)}
                            >
                                <Heart size={22} fill={isWishlisted ? 'currentColor' : 'none'} />
                            </button>
                        </div>

                        <div className="product-features">
                            <div className="feature">
                                <Truck size={20} />
                                <div>
                                    <strong>Free Delivery</strong>
                                    <span>On orders over ₹500</span>
                                </div>
                            </div>
                            <div className="feature">
                                <Shield size={20} />
                                <div>
                                    <strong>Quality Guaranteed</strong>
                                    <span>100% fresh produce</span>
                                </div>
                            </div>
                            <div className="feature">
                                <RotateCcw size={20} />
                                <div>
                                    <strong>Easy Returns</strong>
                                    <span>30-day return policy</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section className="related-section">
                    <div className="container">
                        <h2>Related Products</h2>
                        <div className="related-grid">
                            {relatedProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}
