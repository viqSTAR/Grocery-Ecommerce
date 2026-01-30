import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Category } from '../../types';
import './CategoryCard.css';

interface CategoryCardProps {
    category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
    return (
        <Link to={`/category/${category.slug}`} className="category-card">
            <div className="category-image-wrapper">
                <img
                    src={category.image}
                    alt={category.name}
                    className="category-image"
                />
                <div className="category-overlay"></div>
            </div>

            <div className="category-content">
                <h3 className="category-name">{category.name}</h3>
                <p className="category-description">{category.description}</p>

                <div className="category-footer">
                    <span className="category-count">{category.productCount} Products</span>
                    <span className="category-link">
                        Browse <ArrowRight size={16} />
                    </span>
                </div>
            </div>
        </Link>
    );
}
