import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, LogOut, ShoppingBag, MapPin, Heart, Settings, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

export default function Profile() {
    const { user, isLoggedIn, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!isLoggedIn) {
        return (
            <main className="profile-page">
                <div className="container">
                    <div className="profile-guest">
                        <div className="guest-icon">
                            <User size={64} />
                        </div>
                        <h2>Welcome to Fresh by Hrite</h2>
                        <p>Sign in to access your profile, track orders, and enjoy personalized recommendations.</p>
                        <Link to="/login" className="btn btn-primary btn-lg">
                            Sign In / Create Account
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="profile-page">
            <div className="container">
                <div className="profile-header">
                    <div className="profile-avatar">
                        <span>{user?.name.charAt(0).toUpperCase()}</span>
                    </div>
                    <div className="profile-info">
                        <h1>{user?.name}</h1>
                        <p className="profile-member">Fresh by Hrite Member</p>
                    </div>
                </div>

                <div className="profile-content">
                    <div className="profile-details-card">
                        <h3>Account Information</h3>
                        <div className="detail-row">
                            <User size={20} />
                            <div>
                                <span className="detail-label">Full Name</span>
                                <span className="detail-value">{user?.name}</span>
                            </div>
                        </div>
                        <div className="detail-row">
                            <Mail size={20} />
                            <div>
                                <span className="detail-label">Email</span>
                                <span className="detail-value">{user?.email}</span>
                            </div>
                        </div>
                        <div className="detail-row">
                            <Phone size={20} />
                            <div>
                                <span className="detail-label">Phone</span>
                                <span className="detail-value">{user?.phone}</span>
                            </div>
                        </div>
                    </div>

                    <div className="profile-menu">
                        <h3>Quick Links</h3>
                        <div className="menu-item">
                            <ShoppingBag size={20} />
                            <span>My Orders</span>
                            <ChevronRight size={18} />
                        </div>
                        <div className="menu-item">
                            <MapPin size={20} />
                            <span>Saved Addresses</span>
                            <ChevronRight size={18} />
                        </div>
                        <div className="menu-item">
                            <Heart size={20} />
                            <span>Wishlist</span>
                            <ChevronRight size={18} />
                        </div>
                        <div className="menu-item">
                            <Settings size={20} />
                            <span>Settings</span>
                            <ChevronRight size={18} />
                        </div>
                        <div className="menu-item logout" onClick={handleLogout}>
                            <LogOut size={20} />
                            <span>Logout</span>
                            <ChevronRight size={18} />
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
