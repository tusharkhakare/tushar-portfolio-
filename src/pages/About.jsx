import SEO from '../utils/SEO';
import ScrollReveal from '../components/animations/ScrollReveal';

const About = () => {
    return (
        <div className="p-8 max-w-5xl mx-auto min-h-screen pb-32 pt-10">
            <SEO title="About" description="Discover the strategist behind the analysis." />

            <ScrollReveal>
                <h1 className="text-5xl md:text-7xl font-black mb-16 tracking-tighter border-b border-white/10 pb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Beyond the Metrics.</h1>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
                <div className="space-y-16">
                    <ScrollReveal delay={0.2}>
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[var(--accent)] mb-4">01. The Analyst</h2>
                        <p className="text-xl text-white/80 leading-relaxed font-light">
                            I'm Tushar Khakare, a Business Analyst focused on uncovering the "why" behind the numbers and translating ambiguity into clear, actionable roadmaps.
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.3}>
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[var(--accent)] mb-4">02. Systems & Empathy</h2>
                        <p className="text-xl text-white/80 leading-relaxed font-light">
                            Great analysis sits at the intersection of data and people. I partner closely with stakeholders, product teams, and engineers to align business goals with practical execution.
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.4}>
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[var(--accent)] mb-4">03. Relentless Clarity</h2>
                        <p className="text-xl text-white/80 leading-relaxed font-light">
                            Whether dissecting operational bottlenecks, refining workflows, or challenging assumptions, I believe structured clarity is the strongest driver of real-world impact.
                        </p>
                    </ScrollReveal>
                </div>

                <div className="space-y-8 md:mt-24">
                    <ScrollReveal delay={0.5}>
                        <div className="aspect-square bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl flex items-center justify-center p-8 text-center relative overflow-hidden group hover:border-[var(--accent)]/50 transition-colors duration-500">
                            <div className="absolute inset-0 bg-[var(--accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />
                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-full bg-white/10 mx-auto mb-6 flex items-center justify-center backdrop-blur-md">
                                    <svg className="w-8 h-8 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                </div>
                                <h3 className="text-2xl font-bold mb-3 tracking-tight">Requirement Architecture</h3>
                                <p className="text-white/60 text-lg font-light leading-relaxed">Crafting crisp BRDs, PRDs, and user stories that eliminate guesswork and keep delivery teams focused on high-value outcomes.</p>
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.6}>
                        <div className="aspect-[4/3] bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl flex items-center justify-center p-8 text-center relative overflow-hidden group hover:border-[var(--accent)]/50 transition-colors duration-500">
                            <div className="absolute inset-0 bg-[var(--accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />
                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-full bg-white/10 mx-auto mb-6 flex items-center justify-center backdrop-blur-md">
                                    <svg className="w-8 h-8 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                                </div>
                                <h3 className="text-2xl font-bold mb-3 tracking-tight">Decision Intelligence</h3>
                                <p className="text-white/60 text-lg font-light leading-relaxed">Combining SQL, BI dashboards, and root-cause analysis to turn raw operational data into confident strategic decisions.</p>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </div>
    );
};

export default About;
