import React from 'react';
import Reveal from './Reveal';
import './ProjectsSection.css';

const ProjectsSection = () => {
    const projects = [
        {
            title: 'Enterprise Network Optimization',
            description: 'Maintained and optimized the local area network for Pertamina MOR V, enhancing reliability and reducing latency across the corporate floor.',
            tags: ['Mikrotik', 'Network Design', 'Routing'],
        },
        {
            title: 'Radio Communication Network',
            description: 'Maintained and monitored enterprise radio communication systems, ensuring clear and reliable transmissions across all operational areas.',
            tags: ['Radio', 'Communication', 'Support'],
        },
        {
            title: 'IT Helpdesk & Troubleshooting',
            description: 'Provided robust support for IT related issues, handling troubleshooting at the hardware and software level to improve operational efficiency.',
            tags: ['Hardware', 'ITIL', 'Helpdesk'],
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="container">
                <Reveal animation="slide-right">
                    <h2 className="section-title">Experience & Projects</h2>
                </Reveal>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <Reveal animation="fade-up" delay={0.1 * index} key={index}>
                            <div
                                className="project-card glass-panel"
                            >
                                <div className="project-content">
                                    <div className="project-header">
                                        <div className="folder-icon">📁</div>
                                    </div>
                                    <h3 className="project-title">{project.title}</h3>
                                    <p className="project-description">{project.description}</p>
                                </div>
                                <ul className="project-tech-list">
                                    {project.tags.map((tag, i) => <li key={i}>{tag}</li>)}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
