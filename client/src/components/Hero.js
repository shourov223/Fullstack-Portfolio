import React from 'react';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero = () => {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            position: 'relative'
        }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gap: '3rem',
                    alignItems: 'center',
                    textAlign: 'center'
                }}>
                    <div>
                        <h1 style={{
                            fontSize: '3rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem',
                            lineHeight: '1.2'
                        }}>
                            Hi, I'm <span style={{ color: '#fbbf24' }}>Your Name</span>
                        </h1>
                        <h2 style={{
                            fontSize: '1.5rem',
                            marginBottom: '1.5rem',
                            color: '#e5e7eb'
                        }}>
                            Frontend Developer
                        </h2>
                        <p style={{
                            fontSize: '1.1rem',
                            marginBottom: '2rem',
                            maxWidth: '600px',
                            margin: '0 auto 2rem',
                            color: '#d1d5db'
                        }}>
                            I create beautiful, responsive, and user-friendly web applications
                            using modern technologies like React, JavaScript, and CSS.
                        </p>

                        <div style={{
                            display: 'flex',
                            gap: '1rem',
                            justifyContent: 'center',
                            flexWrap: 'wrap',
                            marginBottom: '2rem'
                        }}>
                            <button
                                onClick={() => scrollToSection('projects')}
                                className="btn btn-primary"
                            >
                                View My Work
                            </button>
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="btn btn-outline"
                                style={{
                                    borderColor: 'white',
                                    color: 'white'
                                }}
                            >
                                Get In Touch
                            </button>
                        </div>

                        <div style={{
                            display: 'flex',
                            gap: '1.5rem',
                            justifyContent: 'center'
                        }}>
                            <a
                                href="https://github.com/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: 'white',
                                    transition: 'transform 0.3s ease'
                                }}
                                onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                            >
                                <Github size={24} />
                            </a>
                            <a
                                href="https://linkedin.com/in/yourusername"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: 'white',
                                    transition: 'transform 0.3s ease'
                                }}
                                onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                            >
                                <Linkedin size={24} />
                            </a>
                            <a
                                href="mailto:your@email.com"
                                style={{
                                    color: 'white',
                                    transition: 'transform 0.3s ease'
                                }}
                                onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                            >
                                <Mail size={24} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
