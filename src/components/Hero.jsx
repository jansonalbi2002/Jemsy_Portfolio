import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="section">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                style={{ position: 'relative', zIndex: 10 }}
            >
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 1 }}
                    className="text-gradient"
                    style={{
                        fontSize: '1rem',
                        marginBottom: '1.25rem',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        fontWeight: 500
                    }}
                >
                    Biotechnology & Forensic Sciences
                </motion.p>

                <h1 style={{
                    fontSize: 'clamp(3.5rem, 8vw, 7rem)',
                    lineHeight: 1.05,
                    marginBottom: '1.5rem',
                    fontWeight: 700,
                    marginLeft: '-0.05em' // Optical alignment
                }}>
                    JEMSY <br />
                    <span className="text-gradient-accent text-glow">ALBI MARIA</span>
                </h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 1 }}
                    style={{
                        maxWidth: '540px',
                        fontSize: '1.125rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.6,
                        marginBottom: '2.5rem'
                    }}
                >
                    Exploring the intersections of Molecular Biology, Immunology, and Genetics to build a better future.
                    Unraveling the code of life from Bengaluru to the observable universe.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.8 }}
                    style={{ display: 'flex', gap: '1rem' }}
                >
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(0, 240, 255, 0.4)", background: "rgba(0, 240, 255, 0.1)" }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                            background: 'transparent',
                            border: '1px solid var(--accent-cyan)',
                            color: 'var(--accent-cyan)',
                            padding: '1rem 2.5rem',
                            fontSize: '0.9rem',
                            borderRadius: '30px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            fontWeight: 600,
                            backdropFilter: 'blur(10px)',
                            transition: 'background 0.3s'
                        }}
                        onClick={() => window.location.href = 'mailto:jemsy.a.maria@gmail.com'}
                    >
                        Initiate Contact
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05, color: '#fff' }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--text-secondary)',
                            padding: '1rem 2rem',
                            fontSize: '0.9rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            transition: 'color 0.3s'
                        }}
                        onClick={() => {
                            window.scrollTo({
                                top: window.innerHeight,
                                behavior: 'smooth'
                            })
                        }}
                    >
                        Explore Data ↓
                    </motion.button>
                </motion.div>
            </motion.div>
        </section>
    );
}
