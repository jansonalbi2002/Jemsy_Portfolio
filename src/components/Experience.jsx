import { motion } from 'framer-motion';
import { Beaker, Activity, CheckCircle2, Terminal, Database } from 'lucide-react';

const experiences = [
    {
        company: "Centre of Bioinformatics Research and Technology",
        role: "Trainee",
        location: "Karnataka, India (Remote)",
        duration: "Jul 2025 – Aug 2025",
        icon: <Terminal size={24} color="var(--accent-cyan)" />,
        responsibilities: [
            "Utilized Python and Biopython to streamline bioinformatics workflows and analysis.",
            "Completed intensive certification in Next Generation Sequencing (NGS) Data Analysis.",
            "Applied computational biology methodologies to biological data processing."
        ]
    },
    {
        company: "BioNome | Bridging Science and Innovation",
        role: "Bioinformatics Analyst Intern",
        location: "Bengaluru, Karnataka, India (On-site)",
        duration: "Apr 2025 – May 2025",
        icon: <Database size={24} color="var(--accent-cyan)" />,
        responsibilities: [
            "Applied bioinformatics and computational biology techniques for data-driven insights.",
            "Developed an understanding of industry-standard computational applications.",
            "Achieved Bioinformatics Data Analysis Internship certification."
        ]
    },
    {
        company: "ALS Testing Services India Private Limited",
        role: "Microbiology Intern",
        location: "Bengaluru, Karnataka",
        duration: "May 2024 – Jun 2024",
        icon: <Beaker size={24} color="var(--accent-cyan)" />,
        responsibilities: [
            "Conducted extensive Laboratory Experiments and Testing",
            "Performed detailed Environment Monitoring protocols",
            "Managed Microbial Culturing and Identification processes"
        ]
    }
];

export default function Experience() {
    return (
        <section className="section" id="experience" style={{ padding: '4rem 2rem' }}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
            >
                <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Activity color="var(--accent-green)" size={32} />
                    Professional <span className="text-gradient">Experience</span>
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {experiences.map((exp, idx) => (
                        <div key={idx} className="glass-panel" style={{ padding: '2.5rem', position: 'relative' }}>

                            {/* Decorative line */}
                            <div style={{
                                position: 'absolute',
                                left: 0,
                                top: 0,
                                bottom: 0,
                                width: '4px',
                                background: 'linear-gradient(to bottom, var(--accent-cyan), var(--accent-green))'
                            }} />

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                                        <div style={{
                                            padding: '0.75rem',
                                            background: 'rgba(0, 240, 255, 0.05)',
                                            borderRadius: '12px',
                                            border: '1px solid rgba(0, 240, 255, 0.2)'
                                        }}>
                                            {exp.icon}
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>{exp.role}</h3>
                                            <p style={{ color: 'var(--accent-cyan)', fontSize: '1.1rem' }}>{exp.company}</p>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right', color: 'var(--text-secondary)' }}>
                                    <p style={{ fontWeight: 500, color: '#fff' }}>{exp.duration}</p>
                                    <p style={{ fontSize: '0.9rem' }}>{exp.location}</p>
                                </div>
                            </div>

                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {exp.responsibilities.map((resp, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 + (i * 0.1) }}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            gap: '0.75rem',
                                            marginBottom: '0.75rem',
                                            color: 'var(--text-secondary)',
                                            lineHeight: 1.5
                                        }}
                                    >
                                        <CheckCircle2 size={18} color="var(--accent-green)" style={{ marginTop: '3px', flexShrink: 0 }} />
                                        <span>{resp}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
