import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMenuOpen(false);
    };

    return (
        <header style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            zIndex: 1000,
            borderBottom: '1px solid #e5e7eb'
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem 20px'
            }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937' }}>
                    Portfolio
                </div>

                {/* Desktop Menu */}
                <nav style={{ display: 'none' }} className="desktop-nav">
                    <ul style={{
                        display: 'flex',
                        listStyle: 'none',
                        gap: '2rem',
                        margin: 0,
                        padding: 0
                    }}>
                        <li>
                            <button
                                onClick={() => scrollToSection('home')}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '1rem',
                                    color: '#4b5563',
                                    transition: 'color 0.3s ease'
                                }}
                                onMouseOver={(e) => e.target.style.color = '#3b82f6'}
                                onMouseOut={(e) => e.target.style.color = '#4b5563'}
                            >
                                Home
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => scrollToSection('about')}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '1rem',
                                    color: '#4b5563',
                                    transition: 'color 0.3s ease'
                                }}
                                onMouseOver={(e) => e.target.style.color = '#3b82f6'}
                                onMouseOut={(e) => e.target.style.color = '#4b5563'}
                            >
                                About
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => scrollToSection('projects')}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '1rem',
                                    color: '#4b5563',
                                    transition: 'color 0.3s ease'
                                }}
                                onMouseOver={(e) => e.target.style.color = '#3b82f6'}
                                onMouseOut={(e) => e.target.style.color = '#4b5563'}
                            >
                                Projects
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => scrollToSection('contact')}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '1rem',
                                    color: '#4b5563',
                                    transition: 'color 0.3s ease'
                                }}
                                onMouseOver={(e) => e.target.style.color = '#3b82f6'}
                                onMouseOut={(e) => e.target.style.color = '#4b5563'}
                            >
                                Contact
                            </button>
                        </li>
                    </ul>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'block'
                    }}
                    className="mobile-menu-btn"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div style={{
                    background: 'white',
                    borderTop: '1px solid #e5e7eb',
                    padding: '1rem 0'
                }}>
                    <div className="container">
                        <ul style={{
                            listStyle: 'none',
                            margin: 0,
                            padding: 0,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem'
                        }}>
                            <li>
                                <button
                                    onClick={() => scrollToSection('home')}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '1rem',
                                        color: '#4b5563',
                                        width: '100%',
                                        textAlign: 'left',
                                        padding: '0.5rem 0'
                                    }}
                                >
                                    Home
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('about')}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '1rem',
                                        color: '#4b5563',
                                        width: '100%',
                                        textAlign: 'left',
                                        padding: '0.5rem 0'
                                    }}
                                >
                                    About
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('projects')}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '1rem',
                                        color: '#4b5563',
                                        width: '100%',
                                        textAlign: 'left',
                                        padding: '0.5rem 0'
                                    }}
                                >
                                    Projects
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('contact')}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '1rem',
                                        color: '#4b5563',
                                        width: '100%',
                                        textAlign: 'left',
                                        padding: '0.5rem 0'
                                    }}
                                >
                                    Contact
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            )}

            <style jsx>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: block !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }
      `}</style>
        </header>
    );
};

export default Header;
