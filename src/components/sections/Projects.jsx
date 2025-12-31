import React from 'react';
import { motion } from 'framer-motion';
import { StaggerContainer, StaggerItem } from '../animations/ScrollReveal';

const projects = [
    {
        title: "RUI — Traceability System Platform",
        subtitle: "Systems Engineering • Backend Workflows • Auditability",
        description: "Designed and built a traceability platform for end-to-end visibility across complex process flows, modeling entities, state transitions, and verification layers to ensure transparency, consistency, and auditability under real-world constraints."
    },
    {
        title: "AI-Assisted Invoice Processing & Expense Automation System",
        subtitle: "AI Systems • Backend Pipelines • Data Validation",
        description: "Built an AI-powered expense and invoice automation system focused on document ingestion, structured data extraction, validation logic, and failure-aware pipelines for handling noisy, real-world financial documents."
    },
    {
        title: "Workflow Automation & Execution System (Experimental)",
        subtitle: "Automation • Orchestration • Execution Engines",
        description: "Designed and experimented with a workflow automation system inspired by n8n and Zapier, modeling triggers, actions, execution graphs, retries, failure handling, and observability to understand production-grade orchestration trade-offs."
    },
    {
        title: "AI-Powered Pitch Enablement Platform",
        subtitle: "AI/LLM Systems • Full-Stack Engineering • Real-Time Feedback",
        description: "Built an AI-driven pitch evaluation platform combining speech analysis, structured scoring, and simulated investor interactions, while handling latency, API instability, and LLM failure modes in real-time environments."
    },
    {
        title: "Chrome Extension — Productivity & Automation Tool",
        subtitle: "Browser Systems • Lightweight Automation • Distribution Constraints",
        description: "Developed and shipped a Chrome extension focused on improving user workflows, working within browser performance limits, permission constraints, and distribution requirements of the Chrome Web Store ecosystem."
    },
    {
        title: "Technical Blogging Platform",
        subtitle: "Developer Writing • Systems Thinking • Knowledge Distribution",
        description: "Built and maintained a personal technical blogging platform focused on system design, AI tooling limitations, and engineering learnings from real-world experiments, emphasizing clarity over abstraction."
    },
    {
        title: "Nutramize — Health & Nutrition System (Early Product)",
        subtitle: "Product Engineering • Data Modeling • Applied Systems",
        description: "Designed an early-stage health and nutrition platform focused on structured data modeling, user input pipelines, and system-driven recommendations, exploring how software constraints shape real-world user behavior."
    }
];

const ProjectCard = ({ project, isLast }) => {
    return (
        <section className="project-section" style={{ padding: '56px 60px 0' }}>
            <div className="container">
                <StaggerItem>
                    <div style={{ maxWidth: '900px', marginBottom: '56px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px', flexWrap: 'wrap', gap: '16px' }}>
                            <h3 style={{ fontSize: '32px', fontWeight: 700, letterSpacing: '-0.02em', color: '#fff' }}>
                                {project.title}
                            </h3>
                        </div>

                        <div style={{
                            fontSize: '11px',
                            color: 'var(--text-muted)',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            marginBottom: '16px',
                            display: 'flex',
                            gap: '12px',
                            opacity: 0.8
                        }}>
                            {project.subtitle}
                        </div>

                        <p style={{
                            fontSize: '15px',
                            lineHeight: 1.6,
                            color: 'var(--text-secondary)',
                            maxWidth: '780px',
                            fontWeight: 400
                        }}>
                            {project.description}
                        </p>
                    </div>

                    {!isLast && (
                        <motion.div
                            initial={{ scaleX: 0, opacity: 0 }}
                            whileInView={{ scaleX: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                            style={{
                                height: '1px',
                                background: 'linear-gradient(90deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
                                width: '100%',
                                originX: 0
                            }}
                        />
                    )}
                </StaggerItem>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @media (max-width: 768px) {
                    .project-section {
                        padding: 40px 20px 0 !important;
                    }
                    .project-section .container > div > div:first-child {
                        marginBottom: 40px !important;
                    }
                    h3 {
                        font-size: 20px !important;
                    }
                    p {
                        font-size: 14px !important;
                    }
                }
            `}} />
        </section>
    );
};

const Projects = () => {
    return (
        <div id="projects" style={{ marginTop: '0', paddingBottom: '80px' }}>
            <StaggerContainer staggerBy={0.1}>
                {projects.map((project, index) => (
                    <ProjectCard
                        key={index}
                        project={project}
                        isLast={index === projects.length - 1}
                    />
                ))}
            </StaggerContainer>
        </div>
    );
};

export default Projects;
