import { Link } from 'react-router-dom';
import SEO from '../utils/SEO';
import HeroParticles from '../components/animations/HeroParticles';
import ScrollReveal from '../components/animations/ScrollReveal';

const Home = () => {
    return (
        <div className="w-full">
            <SEO title="Home" />
            <HeroParticles />

            {/* Hero Section */}
            <div className="relative flex flex-col items-center justify-center min-h-screen px-6 pt-20">
                <ScrollReveal delay={0.1} className="z-10 mb-6">
                    <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-[0.25em] uppercase text-[var(--accent)] border border-[var(--accent)]/30 rounded-full bg-[var(--accent)]/10">
                        Business Analyst
                    </span>
                </ScrollReveal>

                <ScrollReveal delay={0.2} className="z-10 text-center">
                    <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-4 py-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-[var(--text-light)] to-white/40">
                        Tushar<br />Khakare
                    </h1>
                </ScrollReveal>

                <ScrollReveal delay={0.4} className="z-10 text-center max-w-3xl mb-12">
                    <p className="text-xl md:text-3xl font-light text-white/70 leading-relaxed">
                        I think beyond the obvious, turn complexity into clarity, and transform ideas into <span className="text-[var(--accent)] font-medium">Real-World Impact.</span>
                    </p>
                </ScrollReveal>

                <ScrollReveal delay={0.6} className="z-10 mt-12 animate-bounce flex flex-col items-center justify-center">
                    <p className="text-xs font-bold tracking-[0.3em] uppercase text-white/40 mb-4">Scroll to explore</p>
                    <div className="w-px h-16 bg-gradient-to-b from-[var(--accent)] to-transparent mx-auto" />
                </ScrollReveal>
            </div>

            {/* Quick Overview Section */}
            <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 grid grid-cols-1 md:grid-cols-3 gap-8">
                <ScrollReveal delay={0.1}>
                    <Link to="/about" className="group block p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-[var(--accent)]/50 transition-all duration-500 overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <h2 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-[var(--accent)] transition-colors relative z-10">The Strategist</h2>
                        <p className="text-white/60 font-light leading-relaxed relative z-10">Discover how I bridge business goals, stakeholder alignment, and human-centered thinking.</p>
                    </Link>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                    <Link to="/tech" className="group block p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-[var(--accent)]/50 transition-all duration-500 overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <h2 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-[var(--accent)] transition-colors relative z-10">The Toolkit</h2>
                        <p className="text-white/60 font-light leading-relaxed relative z-10">Explore my expertise in SQL, Power BI, process modeling, and data storytelling.</p>
                    </Link>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                    <Link to="/projects" className="group block p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-[var(--accent)]/50 transition-all duration-500 overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <h2 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-[var(--accent)] transition-colors relative z-10">The Impact</h2>
                        <p className="text-white/60 font-light leading-relaxed relative z-10">See case studies where structured analysis drove measurable business outcomes.</p>
                    </Link>
                </ScrollReveal>
            </div>
        </div>
    );
};

export default Home;
