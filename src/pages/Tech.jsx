import SEO from '../utils/SEO';
import ScrollReveal from '../components/animations/ScrollReveal';
import MagneticHover from '../components/animations/MagneticHover';

const Tech = () => {
    const skills = [
        "SQL", "Power BI", "Tableau", "Excel & Modeling",
        "Python", "BRD / PRD Authoring", "User Stories",
        "BPMN & Process Mapping", "Jira & Confluence", "Agile & Scrum",
        "Stakeholder Management", "Gap & Root-Cause Analysis",
        "KPI & Metrics Design", "A/B Testing", "UAT", "Figma Wireframing"
    ];

    return (
        <div className="p-8 max-w-5xl mx-auto min-h-screen pt-10 pb-32">
            <SEO title="Toolkit & Skills" description="The analytical tools and frameworks I use to turn complexity into clarity." />

            <ScrollReveal>
                <h1 className="text-5xl md:text-7xl font-black mb-16 tracking-tighter border-b border-white/10 pb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">The Toolkit.</h1>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
                <p className="text-2xl md:text-3xl text-white/80 max-w-3xl mb-16 leading-relaxed font-light">
                    Business Analyst bridging strategy, data, and delivery. I don't just gather requirements; <span className="text-[var(--accent)] font-medium">I architect clarity.</span>
                </p>
            </ScrollReveal>

            <div className="flex flex-wrap gap-4 md:gap-6">
                {skills.map((skill, index) => (
                    <ScrollReveal key={skill} delay={0.05 * index}>
                        <MagneticHover strength={50}>
                            <div className="px-8 py-5 rounded-full border border-white/10 bg-white/5 hover:bg-[var(--accent)] hover:border-transparent transition-all duration-300 backdrop-blur-sm cursor-none text-xl font-medium tracking-tight">
                                {skill}
                            </div>
                        </MagneticHover>
                    </ScrollReveal>
                ))}
            </div>
        </div>
    );
};

export default Tech;
