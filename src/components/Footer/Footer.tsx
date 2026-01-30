import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="container footer-grid">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <div className="logo-icon">
                                <Leaf size={24} />
                            </div>
                            <span className="logo-text">Fresh<span> by Hrite</span></span>
                        </Link>
                        <p className="footer-tagline">
                            Your trusted source for fresh, organic produce delivered straight
                            from local farms to your doorstep.
                        </p>
                        <div className="footer-social">
                            <a href="#" className="social-link" aria-label="Facebook">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="social-link" aria-label="Twitter">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="social-link" aria-label="Instagram">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="social-link" aria-label="Youtube">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>Shop</h4>
                        <ul>
                            <li><Link to="/category/fruits">Fresh Fruits</Link></li>
                            <li><Link to="/category/vegetables">Organic Vegetables</Link></li>
                            <li><Link to="/category/meat">Premium Meat</Link></li>
                            <li><Link to="/">Special Offers</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>Support</h4>
                        <ul>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">FAQs</a></li>
                            <li><a href="#">Shipping Info</a></li>
                            <li><a href="#">Returns & Refunds</a></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4>Contact Us</h4>
                        <ul>
                            <li>
                                <MapPin size={18} />
                                <span>Gardani Baag, Patna 800001</span>
                            </li>
                            <li>
                                <Phone size={18} />
                                <span>+91 6206733818</span>
                            </li>
                            <li>
                                <Mail size={18} />
                                <span>hrite.business@proton.me</span>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-newsletter">
                        <h4>Newsletter</h4>
                        <p>Subscribe for exclusive deals and fresh updates!</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="newsletter-input"
                            />
                            <button type="submit" className="newsletter-btn">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container footer-bottom-content">
                    <p>&copy; {currentYear} Fresh by Hrite. All rights reserved.</p>
                    <div className="footer-legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
