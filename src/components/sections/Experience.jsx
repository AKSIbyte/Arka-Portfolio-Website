import React from 'react';
import { StaggerContainer, StaggerItem } from '../animations/ScrollReveal';

const experiences = [
    {
        company: "Independent Software & AI Engineer",
        role: "Systems Specialist",
        date: "2023 – Present",
        description: "Focusing on system design, execution reliability, and turning complex ideas into working infrastructure."
    },
    {
        company: "Founder — InVet (AI Automation Platform)",
        role: "Architecture & Execution",
        date: "2025 – Present",
        description: "InVet is an AI automation platform focused on execution systems that let teams design, run, and debug automations as production-grade infrastructure rather than brittle scripts."
    },
    {
        company: "Cisco",
        role: "Cybersecurity Intern",
        date: "2024",
        description: "Infrastructure analysis and security workflow optimization."
    },
    {
        company: "Hackathon Engineer — Smart India Hackathon (RUI)",
        role: "Backend & Systems",
        date: "2024",
        description: "Traceability platform focused on entity modeling, state transitions, and verification layers under strict time constraints."
    }
];

const Experience = () => {
    return (
        <section className="experience" style={{ padding: '80px 60px' }}>
            <div className="container">
                <StaggerContainer staggerBy={0.1}>
                    <StaggerItem>
                        <h2 style={{ marginBottom: '60px', fontSize: 'clamp(36px, 5vw, 48px)' }}>Experience</h2>
                    </StaggerItem>

                    {experiences.map((exp, index) => (
                        <StaggerItem key={index}>
                            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr auto', gap: '40px', padding: '40px 0', borderTop: '1px solid rgba(255, 255, 255, 0.08)', alignItems: 'flex-start' }}>
                                <div>
                                    <h3 style={{ fontSize: 'clamp(20px, 2.5vw, 24px)', marginBottom: '8px', fontWeight: 700, color: '#fff' }}>{exp.company}</h3>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '15px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px' }}>{exp.role}</p>
                                    {exp.description && (
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.6, maxWidth: '600px' }}>{exp.description}</p>
                                    )}
                                </div>
                                <div />
                                <div style={{ color: 'var(--text-muted)', fontSize: '14px', textAlign: 'right', fontWeight: 600, paddingTop: '8px' }}>{exp.date}</div>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @media (max-width: 768px) {
          .experience div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
          .experience div[style*="text-align: right"] {
            text-align: left !important;
          }
        }
      `}} />
        </section>
    );
};

export default Experience;
