import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, ArrowRight, Leaf } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: ''
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear error when user types
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const validate = () => {
        const newErrors: { [key: string]: string } = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
            newErrors.phone = 'Please enter a valid 10-digit phone number';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (validate()) {
            login({
                name: formData.name,
                email: formData.email,
                phone: formData.phone
            });
            navigate('/');
        }
    };

    return (
        <main className="login-page">
            <div className="login-container">
                <div className="login-hero">
                    <div className="login-hero-content">
                        <div className="login-logo">
                            <Leaf size={40} />
                            <span>Fresh by Hrite</span>
                        </div>
                        <h1>Welcome to Fresh Market</h1>
                        <p>Sign in to access fresh organic groceries delivered straight from local farms to your kitchen.</p>

                        <div className="login-features">
                            <div className="login-feature">
                                <span className="feature-icon">🚚</span>
                                <span>Free Delivery on ₹500+</span>
                            </div>
                            <div className="login-feature">
                                <span className="feature-icon">🌿</span>
                                <span>100% Organic Products</span>
                            </div>
                            <div className="login-feature">
                                <span className="feature-icon">⚡</span>
                                <span>Same Day Delivery</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="login-form-section">
                    <div className="login-form-container">
                        <h2>Create Account</h2>
                        <p className="login-subtitle">Enter your details to get started</p>

                        <form onSubmit={handleSubmit} className="login-form">
                            <div className={`form-group ${errors.name ? 'error' : ''}`}>
                                <label htmlFor="name">Full Name</label>
                                <div className="input-wrapper">
                                    <User size={20} />
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                {errors.name && <span className="error-message">{errors.name}</span>}
                            </div>

                            <div className={`form-group ${errors.email ? 'error' : ''}`}>
                                <label htmlFor="email">Email Address</label>
                                <div className="input-wrapper">
                                    <Mail size={20} />
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                    />
                                </div>
                                {errors.email && <span className="error-message">{errors.email}</span>}
                            </div>

                            <div className={`form-group ${errors.phone ? 'error' : ''}`}>
                                <label htmlFor="phone">Phone Number</label>
                                <div className="input-wrapper">
                                    <Phone size={20} />
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                    />
                                </div>
                                {errors.phone && <span className="error-message">{errors.phone}</span>}
                            </div>

                            <button type="submit" className="login-btn">
                                Continue
                                <ArrowRight size={20} />
                            </button>
                        </form>

                        <p className="login-terms">
                            By continuing, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
