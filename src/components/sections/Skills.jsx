import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { StaggerContainer, StaggerItem } from '../animations/ScrollReveal';

const skills = [
    { number: "01", title: "Systems & Backend Engineering", description: "Execution flows, APIs, authentication, data pipelines, observability", tools: ["Node.js", "Go", "PostgreSQL"] },
    { number: "02", title: "AI & LLM Systems", description: "Model integration, prompt failure modes, validation layers, AI-assisted pipelines", tools: ["OpenAI", "Python", "LangChain"] },
    { number: "03", title: "Workflow Automation", description: "Triggers, actions, retries, orchestration logic, execution engines", tools: ["Python", "n8n", "Redis"] },
    { number: "04", title: "Product & Execution", description: "Shipping MVPs, founder-led development, rapid iteration under constraints", tools: ["React", "Next.js", "Framer"] }
];

const Skills = () => {
    const scrollRef = useRef(null);

    const handleWheel = (e) => {
        if (scrollRef.current) {
            scrollRef.current.scrollLeft += e.deltaY;
        }
    };

    return (
        <section className="skills" style={{ backgroundColor: '#0a0a0a', position: 'relative' }}>
            <div className="container">
                <StaggerContainer staggerBy={0.12}>
                    <StaggerItem>
                        <h2 style={{ textAlign: 'center', marginBottom: '80px', fontSize: 'clamp(36px, 5vw, 48px)' }}>Engineering Focus Areas</h2>
                    </StaggerItem>

                    <motion.div
                        ref={scrollRef}
                        onWheel={handleWheel}
                        className="no-scrollbar"
                        style={{
                            display: 'flex',
                            gap: '32px',
                            overflowX: 'auto',
                            paddingBottom: '40px',
                            cursor: 'grab'
                        }}
                    >
                        {skills.map((skill, index) => (
                            <StaggerItem key={index}>
                                <motion.div
                                    className="skill-card"
                                    whileHover={{
                                        y: -4,
                                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)'
                                    }}
                                    style={{
                                        backgroundColor: 'var(--card-bg)',
                                        padding: '48px',
                                        borderRadius: '24px',
                                        border: '1px solid rgba(255, 255, 255, 0.05)',
                                        minWidth: '380px',
                                        transition: 'background-color 0.4s var(--ease-out-quart)'
                                    }}
                                >
                                    <div style={{ fontSize: '72px', fontWeight: 700, opacity: 0.15, marginBottom: '24px', lineHeight: 1, letterSpacing: '-0.02em' }}>
                                        {skill.number}
                                    </div>
                                    <h3 style={{ marginBottom: '16px', fontSize: '24px' }}>{skill.title}</h3>
                                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '16px', fontWeight: 400 }}>{skill.description}</p>
                                    <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
                                        {skill.tools.map(tool => (
                                            <span key={tool} style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', padding: '8px 16px', borderRadius: '999px', fontSize: '12px', fontWeight: 600 }}>
                                                {tool}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            </StaggerItem>
                        ))}
                    </motion.div>
                </StaggerContainer>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @media (max-width: 768px) {
                    .skill-card {
                        min-width: 300px !important;
                        padding: 32px !important;
                    }
                }
            `}} />
        </section>
    );
};

export default Skills;
