import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Truck, MapPin, ChevronLeft, Check, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const generateOrderId = () => 'FM' + Math.random().toString(36).substr(2, 9).toUpperCase();

export default function Checkout() {
    const { items, totalPrice, clearCart } = useCart();
    const [step, setStep] = useState(1);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [orderId] = useState(generateOrderId);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: '',
        country: 'United States',
        cardNumber: '',
        cardName: '',
        expiry: '',
        cvv: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (step < 3) {
            setStep(step + 1);
        } else {
            setOrderPlaced(true);
            clearCart();
        }
    };

    const shipping = totalPrice > 500 ? 0 : 49;
    const tax = totalPrice * 0.08;
    const orderTotal = totalPrice + shipping + tax;

    if (items.length === 0 && !orderPlaced) {
        return (
            <div className="checkout-empty">
                <h2>Your cart is empty</h2>
                <p>Add some products before proceeding to checkout</p>
                <Link to="/" className="btn btn-primary">Continue Shopping</Link>
            </div>
        );
    }

    if (orderPlaced) {
        return (
            <div className="order-success">
                <div className="success-icon">
                    <Check size={48} />
                </div>
                <h1>Order Placed Successfully!</h1>
                <p>Thank you for your order. We'll send you a confirmation email shortly.</p>
                <p className="order-number">Order #{orderId}</p>
                <Link to="/" className="btn btn-primary btn-lg">Continue Shopping</Link>
            </div>
        );
    }

    return (
        <main className="checkout-page">
            <div className="container checkout-container">
                <div className="checkout-header">
                    <Link to="/" className="back-link">
                        <ChevronLeft size={20} />
                        Back to Shopping
                    </Link>
                    <h1>Checkout</h1>
                </div>

                <div className="checkout-progress">
                    <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
                        <div className="step-number">1</div>
                        <span>Shipping</span>
                    </div>
                    <div className="progress-line"></div>
                    <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
                        <div className="step-number">2</div>
                        <span>Payment</span>
                    </div>
                    <div className="progress-line"></div>
                    <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
                        <div className="step-number">3</div>
                        <span>Review</span>
                    </div>
                </div>

                <div className="checkout-content">
                    <div className="checkout-form-section">
                        <form onSubmit={handleSubmit}>
                            {step === 1 && (
                                <div className="form-section animate-slide-up">
                                    <h2>
                                        <MapPin size={22} />
                                        Shipping Information
                                    </h2>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>First Name</label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Last Name</label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Email</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Phone</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Address</label>
                                        <input
                                            type="text"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>City</label>
                                            <input
                                                type="text"
                                                name="city"
                                                value={formData.city}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>ZIP Code</label>
                                            <input
                                                type="text"
                                                name="zipCode"
                                                value={formData.zipCode}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Country</label>
                                            <select
                                                name="country"
                                                value={formData.country}
                                                onChange={handleInputChange}
                                            >
                                                <option>United States</option>
                                                <option>Canada</option>
                                                <option>United Kingdom</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="form-section animate-slide-up">
                                    <h2>
                                        <CreditCard size={22} />
                                        Payment Method
                                    </h2>

                                    <div className="payment-security">
                                        <Lock size={16} />
                                        <span>Your payment information is encrypted and secure</span>
                                    </div>

                                    <div className="form-group">
                                        <label>Card Number</label>
                                        <input
                                            type="text"
                                            name="cardNumber"
                                            placeholder="1234 5678 9012 3456"
                                            value={formData.cardNumber}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Name on Card</label>
                                        <input
                                            type="text"
                                            name="cardName"
                                            value={formData.cardName}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Expiry Date</label>
                                            <input
                                                type="text"
                                                name="expiry"
                                                placeholder="MM/YY"
                                                value={formData.expiry}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>CVV</label>
                                            <input
                                                type="text"
                                                name="cvv"
                                                placeholder="123"
                                                value={formData.cvv}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {step === 3 && (
                                <div className="form-section animate-slide-up">
                                    <h2>
                                        <Truck size={22} />
                                        Review Your Order
                                    </h2>

                                    <div className="review-section">
                                        <h3>Shipping Address</h3>
                                        <p>
                                            {formData.firstName} {formData.lastName}<br />
                                            {formData.address}<br />
                                            {formData.city}, {formData.zipCode}<br />
                                            {formData.country}
                                        </p>
                                    </div>

                                    <div className="review-section">
                                        <h3>Payment Method</h3>
                                        <p>Card ending in •••• {formData.cardNumber.slice(-4)}</p>
                                    </div>

                                    <div className="review-items">
                                        <h3>Items ({items.length})</h3>
                                        {items.map(item => (
                                            <div key={item.product.id} className="review-item">
                                                <img src={item.product.image} alt={item.product.name} />
                                                <div>
                                                    <strong>{item.product.name}</strong>
                                                    <span>Qty: {item.quantity}</span>
                                                </div>
                                                <span className="item-price">
                                                    ₹{((item.product.discount
                                                        ? item.product.price * (1 - item.product.discount / 100)
                                                        : item.product.price) * item.quantity).toFixed(0)}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="form-actions">
                                {step > 1 && (
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setStep(step - 1)}
                                    >
                                        Back
                                    </button>
                                )}
                                <button type="submit" className="btn btn-primary btn-lg">
                                    {step === 3 ? 'Place Order' : 'Continue'}
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="order-summary">
                        <h3>Order Summary</h3>

                        <div className="summary-items">
                            {items.slice(0, 3).map(item => (
                                <div key={item.product.id} className="summary-item">
                                    <img src={item.product.image} alt={item.product.name} />
                                    <div>
                                        <span>{item.product.name}</span>
                                        <span className="qty">x{item.quantity}</span>
                                    </div>
                                </div>
                            ))}
                            {items.length > 3 && (
                                <p className="more-items">+{items.length - 3} more items</p>
                            )}
                        </div>

                        <div className="summary-breakdown">
                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>₹{totalPrice.toFixed(0)}</span>
                            </div>
                            <div className="summary-row">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? 'Free' : `₹${shipping.toFixed(0)}`}</span>
                            </div>
                            <div className="summary-row">
                                <span>Tax</span>
                                <span>₹{tax.toFixed(0)}</span>
                            </div>
                            <div className="summary-row total">
                                <span>Total</span>
                                <span>₹{orderTotal.toFixed(0)}</span>
                            </div>
                        </div>

                        <div className="summary-note">
                            {shipping === 0 && (
                                <p className="free-shipping-note">✓ You qualify for free shipping!</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
