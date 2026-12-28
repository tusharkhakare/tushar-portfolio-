import SEO from '../utils/SEO';
import ScrollReveal from '../components/animations/ScrollReveal';

const Projects = () => {
    return (
        <div className="p-8 max-w-5xl mx-auto min-h-screen pt-10 pb-32">
            <SEO title="Projects" description="Featured business analysis case studies and strategic initiatives." />

            <ScrollReveal>
                <h1 className="text-5xl md:text-7xl font-black mb-16 tracking-tighter border-b border-white/10 pb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Case Studies.</h1>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-16">
                <ScrollReveal delay={0.2}>
                    <div className="group relative block overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 p-8 md:p-16 transition-all hover:bg-white/10 hover:border-white/20">
                        <div className="absolute right-0 top-0 -mt-24 -mr-24 h-96 w-96 rounded-full bg-[var(--accent)] opacity-10 blur-[100px] group-hover:opacity-30 transition-opacity duration-1000" />

                        <div className="relative z-10 flex flex-col xl:flex-row gap-12 items-center justify-between">
                            <div className="max-w-2xl">
                                <span className="inline-block px-4 py-1.5 mb-8 text-xs font-bold tracking-[0.2em] text-[var(--accent)] uppercase border border-[var(--accent)]/30 rounded-full bg-[var(--accent)]/10">Featured · Enterprise ITSM</span>
                                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">ServiceNow ITSM &amp; Workflow Transformation</h2>
                                <p className="text-xl text-white/70 leading-relaxed font-light mb-10">
                                    Spearheaded business requirements elicitation, AS-IS / TO-BE process architecture, and SLA governance for enterprise ServiceNow incident and change management workflows. Partnered with cross-functional engineering and IT operations teams to standardize ticket routing, automate triage criteria, and establish executive KPI dashboards—significantly reducing mean time to resolution (MTTR) and operational overhead.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    {['ServiceNow ITSM', 'BRD / PRD', 'BPMN Process Mapping', 'SLA Governance', 'Stakeholder Alignment', 'UAT'].map(tech => (
                                        <span key={tech} className="px-5 py-2.5 text-sm font-medium bg-black/40 rounded-xl border border-white/10 backdrop-blur-md">{tech}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="hidden xl:flex w-full xl:w-[400px] aspect-square rounded-3xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 items-center justify-center p-8 backdrop-blur-sm group-hover:-translate-y-2 transition-transform duration-700">
                                {/* Decorative Wireframe Mockup */}
                                <div className="w-full h-full border border-white/20 rounded-2xl overflow-hidden flex flex-col opacity-50 shadow-2xl bg-black/50">
                                    <div className="h-6 border-b border-white/20 flex items-center px-4 gap-2 bg-gradient-to-r from-white/10 to-transparent">
                                        <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                                        <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                                        <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                                    </div>
                                    <div className="flex-1 p-6 flex flex-col gap-4">
                                        <div className="h-6 w-1/3 bg-white/20 rounded-md"></div>
                                        <div className="h-3 w-3/4 bg-white/10 rounded-md mb-4"></div>

                                        <div className="flex gap-4">
                                            <div className="flex-1 space-y-3">
                                                <div className="h-16 w-full bg-[var(--accent)]/30 border border-[var(--accent)]/50 rounded-xl flex items-center px-4"><div className="h-2 w-1/2 bg-white/40 rounded"></div></div>
                                                <div className="h-16 w-full bg-white/5 rounded-xl border border-white/5"></div>
                                                <div className="h-16 w-full bg-white/5 rounded-xl border border-white/5"></div>
                                            </div>
                                            <div className="w-1/3 h-full bg-white/5 rounded-xl border border-white/5"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                    <div className="group relative block overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 p-8 md:p-16 transition-all hover:bg-white/10 hover:border-white/20">
                        <div className="absolute left-0 bottom-0 -mb-24 -ml-24 h-96 w-96 rounded-full bg-[var(--accent)] opacity-10 blur-[100px] group-hover:opacity-30 transition-opacity duration-1000" />

                        <div className="relative z-10 max-w-3xl">
                            <span className="inline-block px-4 py-1.5 mb-8 text-xs font-bold tracking-[0.2em] text-[var(--accent)] uppercase border border-[var(--accent)]/30 rounded-full bg-[var(--accent)]/10">AI &amp; LegalTech</span>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">AI Legal Documentation &amp; Contract Intelligence</h2>
                            <p className="text-xl text-white/70 leading-relaxed font-light mb-10">
                                Defined functional specifications, compliance guardrails, and user-acceptance criteria for an AI-driven legal document analyzer. Collaborated with legal counsel and engineering teams to structure automated clause extraction, risk-scoring taxonomies, and audit-ready summary workflows—accelerating contract review cycles while preserving regulatory accuracy.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                {['AI Product Strategy', 'Requirements Engineering', 'Risk & Compliance', 'Gap Analysis', 'User Stories', 'UAT'].map(tech => (
                                    <span key={tech} className="px-5 py-2.5 text-sm font-medium bg-black/40 rounded-xl border border-white/10 backdrop-blur-md">{tech}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </div>
    );
};

export default Projects;
