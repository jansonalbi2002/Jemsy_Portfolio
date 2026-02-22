import { motion } from 'framer-motion';
import { GraduationCap, Code2, Globe2, Heart } from 'lucide-react';

export default function Education() {
    const skills = ["Python", "Biopython", "SQL", "Excel", "Bioinformatics", "Computational Biology"];
    const languages = ["English", "Hindi", "Malayalam", "Basic German"];
    const interests = ["Reading", "Singing", "Trekking"];

    return (
        <section className="section" id="education" style={{ padding: '4rem 2rem' }}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
            >
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>

                    {/* Education Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <h2 style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <GraduationCap color="var(--accent-cyan)" size={32} />
                            <span className="text-gradient">Education</span>
                        </h2>

                        <div className="glass-panel" style={{ padding: '2.5rem' }}>
                            <div style={{ marginBottom: '2rem' }}>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: 600, color: '#fff' }}>Christ University</h3>
                                <p style={{ color: 'var(--accent-cyan)', marginBottom: '0.5rem' }}>BSc Biotechnology, Forensic Sciences</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                    <span>Bengaluru, Karnataka</span>
                                    <span>Expected May 2026</span>
                                </div>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontSize: '0.95rem' }}>
                                    <span style={{ color: '#fff' }}>Relevant Coursework:</span> Molecular Biology, Immunology, Genetics
                                </p>
                            </div>

                            <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '2rem' }} />

                            <div>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: '#fff' }}>Chavara Public School</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                                    <span>Pala, Kerala</span>
                                    <span>2023</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Skills Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <h2 style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <Code2 color="var(--accent-green)" size={32} />
                            <span className="text-gradient">Capabilities</span>
                        </h2>

                        <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                            {/* Computing */}
                            <div>
                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff', marginBottom: '1rem' }}>
                                    <Code2 size={20} color="var(--accent-cyan)" /> Tech Stack
                                </h4>
                                <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                                    {skills.map((skill, i) => (
                                        <span key={i} style={{
                                            padding: '0.5rem 1rem',
                                            background: 'rgba(255,255,255,0.05)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '8px',
                                            color: 'var(--accent-cyan)',
                                            fontSize: '0.9rem'
                                        }}>{skill}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Languages */}
                            <div>
                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff', marginBottom: '1rem' }}>
                                    <Globe2 size={20} color="var(--accent-green)" /> Languages
                                </h4>
                                <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                                    {languages.map((lang, i) => (
                                        <span key={i} style={{
                                            padding: '0.5rem 1rem',
                                            background: 'rgba(57, 255, 20, 0.05)',
                                            border: '1px solid rgba(57, 255, 20, 0.2)',
                                            borderRadius: '8px',
                                            color: 'var(--accent-green)',
                                            fontSize: '0.9rem'
                                        }}>{lang}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Interests */}
                            <div>
                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff', marginBottom: '1rem' }}>
                                    <Heart size={20} color="#ff3366" /> Processing Outside Lab
                                </h4>
                                <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                                    {interests.map((interest, i) => (
                                        <span key={i} style={{
                                            padding: '0.5rem 1rem',
                                            background: 'rgba(255, 51, 102, 0.05)',
                                            border: '1px solid rgba(255, 51, 102, 0.2)',
                                            borderRadius: '8px',
                                            color: '#ff3366',
                                            fontSize: '0.9rem'
                                        }}>{interest}</span>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
