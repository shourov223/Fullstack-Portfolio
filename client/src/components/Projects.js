import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, Github, Calendar } from 'lucide-react';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await axios.get('/api/projects');
            setProjects(response.data);
        } catch (error) {
            setError('Failed to load projects');
            console.error('Error fetching projects:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <section id="projects" className="section">
                <div className="container">
                    <h2 className="section-title">My Projects</h2>
                    <div className="loading">
                        <div className="spinner"></div>
                    </div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section id="projects" className="section">
                <div className="container">
                    <h2 className="section-title">My Projects</h2>
                    <div className="alert alert-error">
                        {error}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="section-title">My Projects</h2>

                {projects.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem' }}>
                        <p style={{ fontSize: '1.2rem', color: '#6b7280' }}>
                            No projects available at the moment.
                        </p>
                    </div>
                ) : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '2rem'
                    }}>
                        {projects.map((project) => (
                            <ProjectCard key={project._id} project={project} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

const ProjectCard = ({ project }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const nextImage = () => {
        setCurrentImageIndex((prev) =>
            prev === project.images.length - 1 ? 0 : prev + 1
        );
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) =>
            prev === 0 ? project.images.length - 1 : prev - 1
        );
    };

    return (
        <div className="card" style={{ overflow: 'hidden' }}>
            {/* Project Image */}
            {project.images && project.images.length > 0 && (
                <div style={{
                    position: 'relative',
                    height: '200px',
                    overflow: 'hidden',
                    background: '#f3f4f6'
                }}>
                    <img
                        src={`http://localhost:5000${project.images[currentImageIndex]}`}
                        alt={project.title}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                        }}
                        onError={(e) => {
                            e.target.style.display = 'none';
                        }}
                    />

                    {project.images.length > 1 && (
                        <>
                            <button
                                onClick={prevImage}
                                style={{
                                    position: 'absolute',
                                    left: '10px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'rgba(0,0,0,0.5)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '30px',
                                    height: '30px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                ‹
                            </button>
                            <button
                                onClick={nextImage}
                                style={{
                                    position: 'absolute',
                                    right: '10px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'rgba(0,0,0,0.5)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '30px',
                                    height: '30px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                ›
                            </button>
                        </>
                    )}

                    {project.featured && (
                        <div style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            background: '#fbbf24',
                            color: 'white',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold'
                        }}>
                            Featured
                        </div>
                    )}
                </div>
            )}

            {/* Project Content */}
            <div style={{ padding: '1.5rem' }}>
                <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                    marginBottom: '0.5rem',
                    color: '#1f2937'
                }}>
                    {project.title}
                </h3>

                <p style={{
                    color: '#6b7280',
                    marginBottom: '1rem',
                    lineHeight: '1.6'
                }}>
                    {project.description}
                </p>

                {/* Technologies */}
                {project.technologies && project.technologies.length > 0 && (
                    <div style={{ marginBottom: '1rem' }}>
                        <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.5rem'
                        }}>
                            {project.technologies.map((tech, index) => (
                                <span
                                    key={index}
                                    style={{
                                        background: '#e5e7eb',
                                        color: '#374151',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '12px',
                                        fontSize: '0.8rem'
                                    }}
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Date */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '1rem',
                    color: '#6b7280',
                    fontSize: '0.9rem'
                }}>
                    <Calendar size={16} />
                    {new Date(project.createdAt).toLocaleDateString()}
                </div>

                {/* Action Buttons */}
                <div style={{
                    display: 'flex',
                    gap: '0.75rem'
                }}>
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                            style={{
                                fontSize: '0.9rem',
                                padding: '0.5rem 1rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                textDecoration: 'none'
                            }}
                        >
                            <ExternalLink size={16} />
                            Live Demo
                        </a>
                    )}

                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline"
                            style={{
                                fontSize: '0.9rem',
                                padding: '0.5rem 1rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                textDecoration: 'none'
                            }}
                        >
                            <Github size={16} />
                            Code
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Projects;
