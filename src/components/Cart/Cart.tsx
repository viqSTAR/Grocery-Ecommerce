import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Cart.css';

export default function Cart() {
    const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();

    if (!isCartOpen) return null;

    const getDiscountedPrice = (item: typeof items[0]) => {
        const price = item.product.discount
            ? item.product.price * (1 - item.product.discount / 100)
            : item.product.price;
        return price * item.quantity;
    };

    return (
        <>
            <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>
            <div className="cart-panel">
                <div className="cart-header">
                    <h2>
                        <ShoppingBag size={24} />
                        Your Cart
                    </h2>
                    <button className="cart-close" onClick={() => setIsCartOpen(false)}>
                        <X size={24} />
                    </button>
                </div>

                {items.length === 0 ? (
                    <div className="cart-empty">
                        <div className="cart-empty-icon">
                            <ShoppingBag size={64} />
                        </div>
                        <h3>Your cart is empty</h3>
                        <p>Add some fresh products to get started!</p>
                        <button className="btn btn-primary" onClick={() => setIsCartOpen(false)}>
                            Start Shopping
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {items.map((item) => (
                                <div key={item.product.id} className="cart-item">
                                    <img
                                        src={item.product.image}
                                        alt={item.product.name}
                                        className="cart-item-image"
                                    />
                                    <div className="cart-item-details">
                                        <h4>{item.product.name}</h4>
                                        <span className="cart-item-unit">/{item.product.unit}</span>
                                        <div className="cart-item-price">
                                            ₹{getDiscountedPrice(item).toFixed(0)}
                                        </div>
                                    </div>
                                    <div className="cart-item-actions">
                                        <div className="quantity-control">
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                                className="quantity-btn"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="quantity-value">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                className="quantity-btn"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <button
                                            className="remove-btn"
                                            onClick={() => removeFromCart(item.product.id)}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="cart-footer">
                            <button className="clear-cart-btn" onClick={clearCart}>
                                Clear Cart
                            </button>

                            <div className="cart-summary">
                                <div className="cart-subtotal">
                                    <span>Subtotal</span>
                                    <span className="subtotal-amount">₹{totalPrice.toFixed(0)}</span>
                                </div>
                                <p className="cart-note">Shipping calculated at checkout</p>
                            </div>

                            <Link
                                to="/checkout"
                                className="checkout-btn"
                                onClick={() => setIsCartOpen(false)}
                            >
                                Checkout
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}
