import { useParams } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { Filter, Grid, List, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard/ProductCard';
import { getProductsByCategory, categories } from '../data/products';
import './Category.css';

type SortOption = 'default' | 'price-low' | 'price-high' | 'name' | 'rating';

export default function Category() {
    const { slug } = useParams<{ slug: string }>();
    const [sortBy, setSortBy] = useState<SortOption>('default');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);

    const category = categories.find(c => c.slug === slug);
    const allProducts = getProductsByCategory(slug || '');

    const filteredProducts = useMemo(() => {
        let products = [...allProducts];

        // Price filter
        products = products.filter(
            p => p.price >= priceRange[0] && p.price <= priceRange[1]
        );

        // Sorting
        switch (sortBy) {
            case 'price-low':
                products.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                products.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                products.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'rating':
                products.sort((a, b) => b.rating - a.rating);
                break;
            default:
                break;
        }

        return products;
    }, [allProducts, sortBy, priceRange]);

    if (!category) {
        return (
            <div className="category-not-found">
                <h2>Category not found</h2>
                <p>The category you're looking for doesn't exist.</p>
            </div>
        );
    }

    return (
        <main className="category-page">
            {/* Hero Banner */}
            <section className="category-hero">
                <div className="category-hero-bg">
                    <img src={category.image} alt={category.name} />
                    <div className="category-hero-overlay"></div>
                </div>
                <div className="container category-hero-content">
                    <h1>{category.name}</h1>
                    <p>{category.description}</p>
                    <span className="category-count-badge">{filteredProducts.length} Products</span>
                </div>
            </section>

            <div className="container category-container">
                {/* Sidebar Filters */}
                <aside className="category-sidebar">
                    <div className="filter-section">
                        <h3>
                            <Filter size={18} />
                            Filters
                        </h3>
                    </div>

                    <div className="filter-section">
                        <h4>Price Range</h4>
                        <div className="price-range">
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={priceRange[1]}
                                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                className="price-slider"
                            />
                            <div className="price-labels">
                                <span>${priceRange[0]}</span>
                                <span>${priceRange[1]}</span>
                            </div>
                        </div>
                    </div>

                    <div className="filter-section">
                        <h4>Availability</h4>
                        <label className="filter-checkbox">
                            <input type="checkbox" defaultChecked />
                            <span>In Stock</span>
                        </label>
                        <label className="filter-checkbox">
                            <input type="checkbox" />
                            <span>On Sale</span>
                        </label>
                    </div>
                </aside>

                {/* Products Grid */}
                <div className="category-products">
                    <div className="category-toolbar">
                        <span className="results-count">
                            Showing {filteredProducts.length} products
                        </span>

                        <div className="toolbar-actions">
                            <div className="sort-dropdown">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                                >
                                    <option value="default">Default Sorting</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="name">Name: A to Z</option>
                                    <option value="rating">Highest Rated</option>
                                </select>
                                <ChevronDown size={16} />
                            </div>

                            <div className="view-toggle">
                                <button
                                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                    onClick={() => setViewMode('grid')}
                                >
                                    <Grid size={18} />
                                </button>
                                <button
                                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                                    onClick={() => setViewMode('list')}
                                >
                                    <List size={18} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className={`products-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="no-products">
                            <p>No products found matching your criteria.</p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
