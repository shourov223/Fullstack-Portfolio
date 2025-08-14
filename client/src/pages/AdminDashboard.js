import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import {
    LogOut,
    Plus,
    Edit,
    Trash2,
    Eye,
    EyeOff,
    ExternalLink,
    Github,
    Mail,
    Calendar,
    User,
    MessageSquare,
    FolderOpen
} from 'lucide-react';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('projects');
    const [projects, setProjects] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showProjectForm, setShowProjectForm] = useState(false);
    const [editingProject, setEditingProject] = useState(null);

    const { admin, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [projectsRes, contactsRes] = await Promise.all([
                axios.get('/api/projects'),
                axios.get('/api/contacts')
            ]);
            setProjects(projectsRes.data);
            setContacts(contactsRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (loading) {
        return (
            <div className="loading" style={{ minHeight: '100vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: '#f9fafb' }}>
            {/* Header */}
            <header style={{
                background: 'white',
                borderBottom: '1px solid #e5e7eb',
                padding: '1rem 0'
            }}>
                <div className="container" style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937' }}>
                        Admin Dashboard
                    </h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ color: '#6b7280' }}>Welcome, {admin?.username}</span>
                        <button
                            onClick={() => navigate('/')}
                            className="btn btn-outline"
                            style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                        >
                            View Site
                        </button>
                        <button
                            onClick={handleLogout}
                            className="btn btn-secondary"
                            style={{
                                fontSize: '0.9rem',
                                padding: '0.5rem 1rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <LogOut size={16} />
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <div className="container" style={{ padding: '2rem 20px' }}>
                {/* Stats Cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1rem',
                    marginBottom: '2rem'
                }}>
                    <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                        <FolderOpen size={32} style={{ color: '#3b82f6', margin: '0 auto 0.5rem' }} />
                        <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937' }}>
                            {projects.length}
                        </h3>
                        <p style={{ color: '#6b7280' }}>Total Projects</p>
                    </div>

                    <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                        <MessageSquare size={32} style={{ color: '#10b981', margin: '0 auto 0.5rem' }} />
                        <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937' }}>
                            {contacts.length}
                        </h3>
                        <p style={{ color: '#6b7280' }}>Total Messages</p>
                    </div>

                    <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                        <Mail size={32} style={{ color: '#f59e0b', margin: '0 auto 0.5rem' }} />
                        <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937' }}>
                            {contacts.filter(c => !c.read).length}
                        </h3>
                        <p style={{ color: '#6b7280' }}>Unread Messages</p>
                    </div>
                </div>

                {/* Tabs */}
                <div style={{
                    display: 'flex',
                    gap: '1rem',
                    marginBottom: '2rem',
                    borderBottom: '1px solid #e5e7eb'
                }}>
                    <button
                        onClick={() => setActiveTab('projects')}
                        style={{
                            padding: '1rem 1.5rem',
                            border: 'none',
                            background: 'none',
                            cursor: 'pointer',
                            borderBottom: activeTab === 'projects' ? '2px solid #3b82f6' : '2px solid transparent',
                            color: activeTab === 'projects' ? '#3b82f6' : '#6b7280',
                            fontWeight: activeTab === 'projects' ? 'bold' : 'normal'
                        }}
                    >
                        Projects ({projects.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('contacts')}
                        style={{
                            padding: '1rem 1.5rem',
                            border: 'none',
                            background: 'none',
                            cursor: 'pointer',
                            borderBottom: activeTab === 'contacts' ? '2px solid #3b82f6' : '2px solid transparent',
                            color: activeTab === 'contacts' ? '#3b82f6' : '#6b7280',
                            fontWeight: activeTab === 'contacts' ? 'bold' : 'normal'
                        }}
                    >
                        Messages ({contacts.filter(c => !c.read).length} unread)
                    </button>
                </div>

                {/* Content */}
                {activeTab === 'projects' && (
                    <ProjectsTab
                        projects={projects}
                        setProjects={setProjects}
                        showProjectForm={showProjectForm}
                        setShowProjectForm={setShowProjectForm}
                        editingProject={editingProject}
                        setEditingProject={setEditingProject}
                    />
                )}

                {activeTab === 'contacts' && (
                    <ContactsTab
                        contacts={contacts}
                        setContacts={setContacts}
                    />
                )}
            </div>
        </div>
    );
};

// Projects Tab Component
const ProjectsTab = ({
    projects,
    setProjects,
    showProjectForm,
    setShowProjectForm,
    editingProject,
    setEditingProject
}) => {
    const deleteProject = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await axios.delete(`/api/projects/${id}`);
                setProjects(projects.filter(p => p._id !== id));
            } catch (error) {
                alert('Error deleting project');
            }
        }
    };

    const handleEdit = (project) => {
        setEditingProject(project);
        setShowProjectForm(true);
    };

    const handleCloseForm = () => {
        setShowProjectForm(false);
        setEditingProject(null);
    };

    return (
        <div>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem'
            }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937' }}>
                    Projects Management
                </h2>
                <button
                    onClick={() => setShowProjectForm(true)}
                    className="btn btn-primary"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <Plus size={20} />
                    Add Project
                </button>
            </div>

            {showProjectForm && (
                <ProjectForm
                    project={editingProject}
                    onClose={handleCloseForm}
                    onSave={(newProject) => {
                        if (editingProject) {
                            setProjects(projects.map(p => p._id === newProject._id ? newProject : p));
                        } else {
                            setProjects([newProject, ...projects]);
                        }
                        handleCloseForm();
                    }}
                />
            )}

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '1.5rem'
            }}>
                {projects.map((project) => (
                    <div key={project._id} className="card" style={{ overflow: 'hidden' }}>
                        {project.images && project.images.length > 0 && (
                            <img
                                src={`http://localhost:5000${project.images[0]}`}
                                alt={project.title}
                                style={{
                                    width: '100%',
                                    height: '200px',
                                    objectFit: 'cover'
                                }}
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                            />
                        )}

                        <div style={{ padding: '1.5rem' }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'start',
                                marginBottom: '1rem'
                            }}>
                                <h3 style={{
                                    fontSize: '1.25rem',
                                    fontWeight: 'bold',
                                    color: '#1f2937'
                                }}>
                                    {project.title}
                                </h3>
                                {project.featured && (
                                    <span style={{
                                        background: '#fbbf24',
                                        color: 'white',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '4px',
                                        fontSize: '0.8rem',
                                        fontWeight: 'bold'
                                    }}>
                                        Featured
                                    </span>
                                )}
                            </div>

                            <p style={{
                                color: '#6b7280',
                                marginBottom: '1rem',
                                lineHeight: '1.5'
                            }}>
                                {project.description}
                            </p>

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
                                                    padding: '0.25rem 0.5rem',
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

                            <div style={{
                                display: 'flex',
                                gap: '0.5rem',
                                marginBottom: '1rem'
                            }}>
                                {project.liveUrl && (
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            color: '#3b82f6',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.25rem',
                                            fontSize: '0.9rem',
                                            textDecoration: 'none'
                                        }}
                                    >
                                        <ExternalLink size={16} />
                                        Live
                                    </a>
                                )}

                                {project.githubUrl && (
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            color: '#3b82f6',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.25rem',
                                            fontSize: '0.9rem',
                                            textDecoration: 'none'
                                        }}
                                    >
                                        <Github size={16} />
                                        Code
                                    </a>
                                )}
                            </div>

                            <div style={{
                                display: 'flex',
                                gap: '0.5rem',
                                borderTop: '1px solid #e5e7eb',
                                paddingTop: '1rem'
                            }}>
                                <button
                                    onClick={() => handleEdit(project)}
                                    className="btn btn-outline"
                                    style={{
                                        fontSize: '0.9rem',
                                        padding: '0.5rem 1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        flex: 1
                                    }}
                                >
                                    <Edit size={16} />
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteProject(project._id)}
                                    className="btn"
                                    style={{
                                        fontSize: '0.9rem',
                                        padding: '0.5rem 1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        background: '#ef4444',
                                        color: 'white',
                                        flex: 1
                                    }}
                                >
                                    <Trash2 size={16} />
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {projects.length === 0 && (
                <div style={{
                    textAlign: 'center',
                    padding: '3rem',
                    color: '#6b7280'
                }}>
                    <FolderOpen size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                    <p style={{ fontSize: '1.1rem' }}>No projects yet. Add your first project!</p>
                </div>
            )}
        </div>
    );
};

// Contacts Tab Component
const ContactsTab = ({ contacts, setContacts }) => {
    const markAsRead = async (id) => {
        try {
            await axios.put(`/api/contacts/${id}/read`);
            setContacts(contacts.map(c =>
                c._id === id ? { ...c, read: true } : c
            ));
        } catch (error) {
            alert('Error marking as read');
        }
    };

    const deleteContact = async (id) => {
        if (window.confirm('Are you sure you want to delete this message?')) {
            try {
                await axios.delete(`/api/contacts/${id}`);
                setContacts(contacts.filter(c => c._id !== id));
            } catch (error) {
                alert('Error deleting message');
            }
        }
    };

    return (
        <div>
            <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#1f2937',
                marginBottom: '2rem'
            }}>
                Contact Messages
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {contacts.map((contact) => (
                    <div
                        key={contact._id}
                        className="card"
                        style={{
                            padding: '1.5rem',
                            border: contact.read ? '1px solid #e5e7eb' : '2px solid #3b82f6'
                        }}
                    >
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'start',
                            marginBottom: '1rem'
                        }}>
                            <div>
                                <h3 style={{
                                    fontSize: '1.1rem',
                                    fontWeight: 'bold',
                                    color: '#1f2937',
                                    marginBottom: '0.5rem'
                                }}>
                                    {contact.subject}
                                </h3>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    color: '#6b7280',
                                    fontSize: '0.9rem'
                                }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <User size={16} />
                                        {contact.name}
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <Mail size={16} />
                                        {contact.email}
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <Calendar size={16} />
                                        {new Date(contact.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                {!contact.read && (
                                    <span style={{
                                        background: '#3b82f6',
                                        color: 'white',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '12px',
                                        fontSize: '0.8rem',
                                        fontWeight: 'bold'
                                    }}>
                                        New
                                    </span>
                                )}
                            </div>
                        </div>

                        <p style={{
                            color: '#374151',
                            lineHeight: '1.6',
                            marginBottom: '1rem',
                            background: '#f9fafb',
                            padding: '1rem',
                            borderRadius: '6px'
                        }}>
                            {contact.message}
                        </p>

                        <div style={{
                            display: 'flex',
                            gap: '0.5rem',
                            borderTop: '1px solid #e5e7eb',
                            paddingTop: '1rem'
                        }}>
                            <a
                                href={`mailto:${contact.email}?subject=Re: ${contact.subject}`}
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
                                <Mail size={16} />
                                Reply
                            </a>

                            {!contact.read && (
                                <button
                                    onClick={() => markAsRead(contact._id)}
                                    className="btn btn-outline"
                                    style={{
                                        fontSize: '0.9rem',
                                        padding: '0.5rem 1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}
                                >
                                    <Eye size={16} />
                                    Mark as Read
                                </button>
                            )}

                            <button
                                onClick={() => deleteContact(contact._id)}
                                className="btn"
                                style={{
                                    fontSize: '0.9rem',
                                    padding: '0.5rem 1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    background: '#ef4444',
                                    color: 'white'
                                }}
                            >
                                <Trash2 size={16} />
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {contacts.length === 0 && (
                <div style={{
                    textAlign: 'center',
                    padding: '3rem',
                    color: '#6b7280'
                }}>
                    <MessageSquare size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                    <p style={{ fontSize: '1.1rem' }}>No messages yet.</p>
                </div>
            )}
        </div>
    );
};

// Project Form Component
const ProjectForm = ({ project, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        title: project?.title || '',
        description: project?.description || '',
        technologies: project?.technologies?.join(', ') || '',
        liveUrl: project?.liveUrl || '',
        githubUrl: project?.githubUrl || '',
        featured: project?.featured || false
    });
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleImageChange = (e) => {
        setImages(Array.from(e.target.files));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const formDataToSend = new FormData();
            formDataToSend.append('title', formData.title);
            formDataToSend.append('description', formData.description);
            formDataToSend.append('technologies', JSON.stringify(
                formData.technologies.split(',').map(tech => tech.trim()).filter(tech => tech)
            ));
            formDataToSend.append('liveUrl', formData.liveUrl);
            formDataToSend.append('githubUrl', formData.githubUrl);
            formDataToSend.append('featured', formData.featured);

            if (project) {
                formDataToSend.append('existingImages', JSON.stringify(project.images || []));
            }

            images.forEach(image => {
                formDataToSend.append('images', image);
            });

            const url = project ? `/api/projects/${project._id}` : '/api/projects';
            const method = project ? 'put' : 'post';

            const response = await axios[method](url, formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            onSave(response.data);
        } catch (error) {
            setError(error.response?.data?.message || 'Error saving project');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem'
        }}>
            <div className="card" style={{
                width: '100%',
                maxWidth: '600px',
                maxHeight: '90vh',
                overflow: 'auto',
                padding: '2rem'
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2rem'
                }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937' }}>
                        {project ? 'Edit Project' : 'Add New Project'}
                    </h2>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'none',
                            border: 'none',
                            fontSize: '1.5rem',
                            cursor: 'pointer',
                            color: '#6b7280'
                        }}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {error && (
                        <div className="alert alert-error">
                            {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="title" className="form-label">Project Title *</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="Enter project title"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description" className="form-label">Description *</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            className="form-textarea"
                            placeholder="Describe your project"
                            rows="4"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="technologies" className="form-label">Technologies</label>
                        <input
                            type="text"
                            id="technologies"
                            name="technologies"
                            value={formData.technologies}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="React, Node.js, MongoDB (comma separated)"
                        />
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '1rem'
                    }}>
                        <div className="form-group">
                            <label htmlFor="liveUrl" className="form-label">Live URL</label>
                            <input
                                type="url"
                                id="liveUrl"
                                name="liveUrl"
                                value={formData.liveUrl}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="https://your-project.com"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="githubUrl" className="form-label">GitHub URL</label>
                            <input
                                type="url"
                                id="githubUrl"
                                name="githubUrl"
                                value={formData.githubUrl}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="https://github.com/username/repo"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="images" className="form-label">Project Images</label>
                        <input
                            type="file"
                            id="images"
                            multiple
                            accept="image/*"
                            onChange={handleImageChange}
                            className="form-input"
                        />
                        <small style={{ color: '#6b7280' }}>
                            You can select multiple images. Max 5 images allowed.
                        </small>
                    </div>

                    <div className="form-group">
                        <label style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            cursor: 'pointer'
                        }}>
                            <input
                                type="checkbox"
                                name="featured"
                                checked={formData.featured}
                                onChange={handleChange}
                            />
                            <span className="form-label" style={{ margin: 0 }}>Featured Project</span>
                        </label>
                    </div>

                    <div style={{
                        display: 'flex',
                        gap: '1rem',
                        justifyContent: 'flex-end',
                        marginTop: '2rem'
                    }}>
                        <button
                            type="button"
                            onClick={onClose}
                            className="btn btn-secondary"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn btn-primary"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            {loading ? (
                                <>
                                    <div className="spinner" style={{ width: '20px', height: '20px' }}></div>
                                    Saving...
                                </>
                            ) : (
                                project ? 'Update Project' : 'Add Project'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminDashboard;
