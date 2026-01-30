import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import './ProductCard.css';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const { addToCart } = useCart();

    const discountedPrice = product.discount
        ? product.price * (1 - product.discount / 100)
        : product.price;

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
    };

    const handleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsWishlisted(!isWishlisted);
    };

    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`} className="product-link">
                <div className="product-image-wrapper">
                    {!imageLoaded && <div className="product-image-skeleton"></div>}
                    <img
                        src={product.image}
                        alt={product.name}
                        className={`product-image ${imageLoaded ? 'loaded' : ''}`}
                        onLoad={() => setImageLoaded(true)}
                    />

                    <div className="product-badges">
                        {product.isNew && <span className="badge badge-new">New</span>}
                        {product.discount && (
                            <span className="badge badge-sale">-{product.discount}%</span>
                        )}
                    </div>

                    <div className="product-actions">
                        <button
                            className={`product-action-btn ${isWishlisted ? 'wishlisted' : ''}`}
                            onClick={handleWishlist}
                            aria-label="Add to wishlist"
                        >
                            <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
                        </button>
                        <Link
                            to={`/product/${product.id}`}
                            className="product-action-btn"
                            aria-label="Quick view"
                        >
                            <Eye size={18} />
                        </Link>
                    </div>
                </div>

                <div className="product-content">
                    <div className="product-category">{product.category}</div>
                    <h3 className="product-name">{product.name}</h3>

                    <div className="product-rating">
                        <Star size={14} fill="#f59e0b" color="#f59e0b" />
                        <span>{product.rating}</span>
                        <span className="product-reviews">({product.reviews})</span>
                    </div>

                    <div className="product-pricing">
                        <div className="product-price">
                            <span className="current-price">₹{discountedPrice.toFixed(0)}</span>
                            {product.discount && (
                                <span className="original-price">₹{product.price.toFixed(0)}</span>
                            )}
                        </div>
                        <span className="product-unit">/{product.unit}</span>
                    </div>
                </div>
            </Link>

            <button className="add-to-cart-btn" onClick={handleAddToCart}>
                <ShoppingCart size={18} />
                <span>Add to Cart</span>
            </button>
        </div>
    );
}
