import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Clock, Sparkles } from 'lucide-react';
import './Hero.css';

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-bg">
                <div className="hero-shape hero-shape-1"></div>
                <div className="hero-shape hero-shape-2"></div>
                <div className="hero-shape hero-shape-3"></div>
            </div>

            <div className="container hero-container">
                <div className="hero-content">
                    <div className="hero-badge">
                        <Sparkles size={16} />
                        <span>Farm Fresh Daily</span>
                    </div>

                    <h1 className="hero-title">
                        Fresh <span className="highlight">Organic</span> Groceries
                        <br />
                        Delivered to Your Door
                    </h1>

                    <p className="hero-subtitle">
                        Discover farm-fresh fruits, vegetables, and premium meat delivered
                        straight from local farms to your kitchen. Quality you can taste.
                    </p>

                    <div className="hero-actions">
                        <Link to="/category/fruits" className="btn btn-primary btn-lg">
                            Shop Now
                            <ArrowRight size={20} />
                        </Link>
                        <Link to="/category/vegetables" className="btn btn-glass btn-lg">
                            Explore Categories
                        </Link>
                    </div>

                    <div className="hero-features">
                        <div className="hero-feature">
                            <div className="hero-feature-icon">
                                <Truck size={20} />
                            </div>
                            <div>
                                <strong>Free Delivery</strong>
                                <span>Orders over $50</span>
                            </div>
                        </div>
                        <div className="hero-feature">
                            <div className="hero-feature-icon">
                                <Shield size={20} />
                            </div>
                            <div>
                                <strong>100% Fresh</strong>
                                <span>Quality guaranteed</span>
                            </div>
                        </div>
                        <div className="hero-feature">
                            <div className="hero-feature-icon">
                                <Clock size={20} />
                            </div>
                            <div>
                                <strong>Same Day</strong>
                                <span>Express delivery</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-image-container">
                        <img
                            src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&q=80"
                            alt="Fresh fruits and vegetables"
                            className="hero-image"
                        />
                        <div className="hero-float-card hero-float-card-1">
                            <img src="https://images.unsplash.com/photo-1518635017498-87f514b751ba?w=600&q=80" alt="Strawberry" />
                            <div>
                                <strong>Strawberries</strong>
                                <span className="text-primary">$6.99</span>
                            </div>
                        </div>
                        <div className="hero-float-card hero-float-card-2">
                            <div className="discount-badge">-20%</div>
                            <span>Fresh Deals</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
