import { motion } from 'framer-motion';
import { Dna, ShieldAlert, Cpu, Award } from 'lucide-react';

const projects = [
    {
        title: "Comprehensive Study of Handedness",
        domain: "Population Genetics",
        icon: <Dna size={32} color="var(--accent-cyan)" />,
        description: [
            "Conducted a large-scale study analysing handedness distribution within a population, considering genetic and environmental influences.",
            "Applied statistical models to determine correlations between handedness, familial inheritance, and external factors.",
            "Utilized data visualization techniques to present findings on population trends."
        ]
    },
    {
        title: "Ant Venom Extract vs Pineapple Juice",
        domain: "Immunology",
        icon: <ShieldAlert size={32} color="var(--accent-green)" />,
        description: [
            "Investigated the biochemical and immunological effects of ant venom extract and pineapple juice on human cells.",
            "Conducted in-vitro experiments to analyze anti-inflammatory and enzymatic properties.",
            "Compared potential therapeutic applications for immune modulation and wound healing."
        ]
    }
];

export default function Projects() {
    return (
        <section className="section" id="projects" style={{ padding: '4rem 2rem' }}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
            >
                <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Cpu color="var(--accent-cyan)" size={32} />
                    Research <span className="text-gradient">Projects</span>
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                    gap: '2rem'
                }}>
                    {projects.map((proj, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10 }}
                            className="glass-panel"
                            style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'flex-start' }}>
                                <div style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    padding: '1rem',
                                    borderRadius: '16px',
                                    border: '1px solid rgba(255,255,255,0.1)'
                                }}>
                                    {proj.icon}
                                </div>
                                <div style={{
                                    background: 'rgba(0, 240, 255, 0.1)',
                                    color: 'var(--accent-cyan)',
                                    padding: '0.4rem 1rem',
                                    borderRadius: '20px',
                                    fontSize: '0.85rem',
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    {proj.domain}
                                </div>
                            </div>

                            <h3 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '1.5rem', lineHeight: 1.3 }}>
                                {proj.title}
                            </h3>

                            <ul style={{ listStyle: 'none', padding: 0, flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                {proj.description.map((desc, i) => (
                                    <li key={i} style={{
                                        color: 'var(--text-secondary)',
                                        fontSize: '0.95rem',
                                        lineHeight: 1.6,
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: '0.5rem'
                                    }}>
                                        <div style={{
                                            width: '6px',
                                            height: '6px',
                                            borderRadius: '50%',
                                            background: 'var(--accent-green)',
                                            marginTop: '8px',
                                            flexShrink: 0
                                        }} />
                                        <span>{desc}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
