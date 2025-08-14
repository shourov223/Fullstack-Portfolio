import React from 'react';
import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer style={{ background: '#1f2937', color: 'white' }}>
            <div className="container" style={{ padding: '3rem 20px' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem',
                    marginBottom: '2rem'
                }}>
                    {/* About Section */}
                    <div>
                        <h3 style={{
                            fontSize: '1.25rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem'
                        }}>
                            Frontend Developer
                        </h3>
                        <p style={{
                            color: '#d1d5db',
                            marginBottom: '1rem',
                            lineHeight: '1.6'
                        }}>
                            Passionate about creating beautiful, functional, and user-friendly web applications
                            using modern technologies and best practices.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a
                                href="https://github.com/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: '#d1d5db',
                                    transition: 'color 0.3s ease'
                                }}
                                onMouseOver={(e) => e.target.style.color = 'white'}
                                onMouseOut={(e) => e.target.style.color = '#d1d5db'}
                            >
                                <Github size={24} />
                            </a>
                            <a
                                href="https://linkedin.com/in/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: '#d1d5db',
                                    transition: 'color 0.3s ease'
                                }}
                                onMouseOver={(e) => e.target.style.color = 'white'}
                                onMouseOut={(e) => e.target.style.color = '#d1d5db'}
                            >
                                <Linkedin size={24} />
                            </a>
                            <a
                                href="mailto:your@email.com"
                                style={{
                                    color: '#d1d5db',
                                    transition: 'color 0.3s ease'
                                }}
                                onMouseOver={(e) => e.target.style.color = 'white'}
                                onMouseOut={(e) => e.target.style.color = '#d1d5db'}
                            >
                                <Mail size={24} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 style={{
                            fontSize: '1.25rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem'
                        }}>
                            Quick Links
                        </h3>
                        <ul style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: 0,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.5rem'
                        }}>
                            <li>
                                <button
                                    onClick={() => scrollToSection('home')}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: '#d1d5db',
                                        cursor: 'pointer',
                                        fontSize: '1rem',
                                        transition: 'color 0.3s ease'
                                    }}
                                    onMouseOver={(e) => e.target.style.color = 'white'}
                                    onMouseOut={(e) => e.target.style.color = '#d1d5db'}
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
                                        color: '#d1d5db',
                                        cursor: 'pointer',
                                        fontSize: '1rem',
                                        transition: 'color 0.3s ease'
                                    }}
                                    onMouseOver={(e) => e.target.style.color = 'white'}
                                    onMouseOut={(e) => e.target.style.color = '#d1d5db'}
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
                                        color: '#d1d5db',
                                        cursor: 'pointer',
                                        fontSize: '1rem',
                                        transition: 'color 0.3s ease'
                                    }}
                                    onMouseOver={(e) => e.target.style.color = 'white'}
                                    onMouseOut={(e) => e.target.style.color = '#d1d5db'}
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
                                        color: '#d1d5db',
                                        cursor: 'pointer',
                                        fontSize: '1rem',
                                        transition: 'color 0.3s ease'
                                    }}
                                    onMouseOver={(e) => e.target.style.color = 'white'}
                                    onMouseOut={(e) => e.target.style.color = '#d1d5db'}
                                >
                                    Contact
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 style={{
                            fontSize: '1.25rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem'
                        }}>
                            Get In Touch
                        </h3>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.5rem',
                            color: '#d1d5db'
                        }}>
                            <p>📧 your@email.com</p>
                            <p>📱 +1 (555) 123-4567</p>
                            <p>📍 Your City, Country</p>
                        </div>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid #374151',
                    paddingTop: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem'
                }}>
                    <p style={{
                        color: '#d1d5db',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        textAlign: 'center'
                    }}>
                        © {currentYear} Your Name. Made with <Heart size={16} style={{ color: '#ef4444' }} /> using React & Node.js
                    </p>

                    <button
                        onClick={scrollToTop}
                        className="btn btn-primary"
                        style={{
                            borderRadius: '50%',
                            width: '50px',
                            height: '50px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: 0
                        }}
                        title="Back to top"
                    >
                        <ArrowUp size={20} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
