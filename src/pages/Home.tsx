import Hero from '../components/Hero/Hero';
import CategoryCard from '../components/CategoryCard/CategoryCard';
import ProductCard from '../components/ProductCard/ProductCard';
import { categories, getFeaturedProducts, products } from '../data/products';
import { Sparkles, Truck, Shield, Leaf, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
    const featuredProducts = getFeaturedProducts();
    const bestSellers = products.filter(p => p.reviews > 100).slice(0, 4);

    return (
        <main className="home">
            <Hero />

            {/* Categories Section */}
            <section className="section categories-section">
                <div className="container">
                    <div className="section-title">
                        <h2>Shop by Category</h2>
                        <p>Explore our wide selection of fresh produce</p>
                    </div>
                    <div className="categories-grid">
                        {categories.map(category => (
                            <CategoryCard key={category.id} category={category} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="section featured-section">
                <div className="container">
                    <div className="section-header">
                        <div className="section-title text-left">
                            <div className="section-badge">
                                <Sparkles size={16} />
                                <span>Special Picks</span>
                            </div>
                            <h2>Featured Products</h2>
                            <p>Hand-selected fresh items just for you</p>
                        </div>
                        <Link to="/category/fruits" className="btn btn-secondary">
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>
                    <div className="products-grid">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section why-section">
                <div className="container">
                    <div className="why-content">
                        <div className="why-text">
                            <h2>Why Choose FreshMarket?</h2>
                            <p>We're committed to bringing you the freshest, highest-quality produce from local farms.</p>

                            <div className="why-features">
                                <div className="why-feature">
                                    <div className="why-feature-icon">
                                        <Leaf size={24} />
                                    </div>
                                    <div>
                                        <h4>100% Organic</h4>
                                        <p>All our products are certified organic and pesticide-free</p>
                                    </div>
                                </div>
                                <div className="why-feature">
                                    <div className="why-feature-icon">
                                        <Truck size={24} />
                                    </div>
                                    <div>
                                        <h4>Same Day Delivery</h4>
                                        <p>Order before 2 PM for same-day delivery in your area</p>
                                    </div>
                                </div>
                                <div className="why-feature">
                                    <div className="why-feature-icon">
                                        <Shield size={24} />
                                    </div>
                                    <div>
                                        <h4>Freshness Guaranteed</h4>
                                        <p>Not satisfied? Get a full refund, no questions asked</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="why-image">
                            <img
                                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80"
                                alt="Fresh produce"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Best Sellers */}
            <section className="section bestsellers-section">
                <div className="container">
                    <div className="section-header">
                        <div className="section-title text-left">
                            <h2>Best Sellers</h2>
                            <p>Our most popular products loved by customers</p>
                        </div>
                        <Link to="/category/vegetables" className="btn btn-secondary">
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>
                    <div className="products-grid grid-4">
                        {bestSellers.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Get 20% Off Your First Order!</h2>
                        <p>Sign up for our newsletter and receive exclusive deals</p>
                        <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Enter your email" />
                            <button type="submit" className="btn btn-primary btn-lg">
                                Get Discount
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
}
