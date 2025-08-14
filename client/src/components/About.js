import React from 'react';
import { Code, Palette, Smartphone, Globe } from 'lucide-react';

const About = () => {
    const skills = [
        'JavaScript (ES6+)',
        'React.js',
        'HTML5 & CSS3',
        'Node.js',
        'MongoDB',
        'Git & GitHub',
        'Responsive Design',
        'REST APIs'
    ];

    const services = [
        {
            icon: <Code size={40} />,
            title: 'Web Development',
            description: 'Building modern, responsive websites using the latest technologies.'
        },
        {
            icon: <Palette size={40} />,
            title: 'UI/UX Design',
            description: 'Creating beautiful and intuitive user interfaces and experiences.'
        },
        {
            icon: <Smartphone size={40} />,
            title: 'Mobile Responsive',
            description: 'Ensuring your website looks great on all devices and screen sizes.'
        },
        {
            icon: <Globe size={40} />,
            title: 'Web Applications',
            description: 'Developing full-stack web applications with modern frameworks.'
        }
    ];

    return (
        <section id="about" className="section" style={{ background: '#f9fafb' }}>
            <div className="container">
                <h2 className="section-title">About Me</h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '3rem',
                    marginBottom: '4rem'
                }}>
                    <div>
                        <h3 style={{
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem',
                            color: '#1f2937'
                        }}>
                            Who I Am
                        </h3>
                        <p style={{
                            fontSize: '1.1rem',
                            lineHeight: '1.8',
                            color: '#4b5563',
                            marginBottom: '1.5rem'
                        }}>
                            I'm a passionate frontend developer with 2+ years of experience creating
                            web applications. I love turning ideas into reality through clean,
                            efficient code and beautiful design.
                        </p>
                        <p style={{
                            fontSize: '1.1rem',
                            lineHeight: '1.8',
                            color: '#4b5563'
                        }}>
                            When I'm not coding, you can find me learning new technologies,
                            contributing to open source projects, or exploring the latest trends
                            in web development.
                        </p>
                    </div>

                    <div>
                        <h3 style={{
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem',
                            color: '#1f2937'
                        }}>
                            My Skills
                        </h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '0.5rem'
                        }}>
                            {skills.map((skill, index) => (
                                <div
                                    key={index}
                                    style={{
                                        background: '#3b82f6',
                                        color: 'white',
                                        padding: '0.5rem 1rem',
                                        borderRadius: '20px',
                                        fontSize: '0.9rem',
                                        textAlign: 'center'
                                    }}
                                >
                                    {skill}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <h3 style={{
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    marginBottom: '2rem',
                    color: '#1f2937'
                }}>
                    What I Do
                </h3>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {services.map((service, index) => (
                        <div key={index} className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                            <div style={{
                                color: '#3b82f6',
                                marginBottom: '1rem',
                                display: 'flex',
                                justifyContent: 'center'
                            }}>
                                {service.icon}
                            </div>
                            <h4 style={{
                                fontSize: '1.25rem',
                                fontWeight: 'bold',
                                marginBottom: '1rem',
                                color: '#1f2937'
                            }}>
                                {service.title}
                            </h4>
                            <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
