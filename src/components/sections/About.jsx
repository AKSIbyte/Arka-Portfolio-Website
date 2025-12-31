import React from 'react';
import { ScrollReveal } from '../animations/ScrollReveal';

const About = () => {
    return (
        <section className="about" id="about">
            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '80px', alignItems: 'center' }}>
                <ScrollReveal delay={0}>
                    <h2 style={{ fontSize: 'clamp(44px, 6vw, 72px)', lineHeight: 1.1 }}>
                        I have <span style={{ color: '#8A8A8A' }}>3+ years of practical experience designing and implementing software and robotic systems</span>
                    </h2>
                </ScrollReveal>
                <ScrollReveal delay={0.2}>
                    <div style={{ display: 'flex', gap: '16px', marginTop: '40px', flexWrap: 'wrap' }}>
                        <a href="https://drive.google.com/file/d/1as53Qv48nBEcrUnzxu5j-eFoJX7Jxly8/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn-pill" style={{ backgroundColor: '#fff', color: '#000' }}>
                            Download Resume
                        </a>
                        <a href="https://www.linkedin.com/in/arka-mukherjee-0180a425b/" className="btn-pill" style={{ backgroundColor: '#1A1A1A', color: '#fff' }}>
                            Connect on LinkedIn
                        </a>
                    </div>
                </ScrollReveal>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @media (max-width: 768px) {
          .about .container {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}} />
        </section>
    );
};

export default About;
