import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../utils/SEO';
import { fetchAllPublishedBlogs } from '../../utils/blogUtils';
import ScrollReveal from '../../components/animations/ScrollReveal';

const BlogList = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadBlogs = async () => {
            setLoading(true);
            try {
                // Fetching from Firebase
                const data = await fetchAllPublishedBlogs();
                setBlogs(data);
            } catch {
                setBlogs([]);
            }
            setLoading(false);
        };
        loadBlogs();
    }, []);

    return (
        <div className="p-8 max-w-5xl mx-auto min-h-screen pt-10 pb-32">
            <SEO title="The Thinker | Blog" description="Writings on life, tech, and mindset." />

            <ScrollReveal>
                <h1 className="text-5xl md:text-7xl font-black mb-16 tracking-tighter border-b border-white/10 pb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">The Thinker.</h1>
            </ScrollReveal>

            {loading ? (
                <div className="w-full space-y-8 animate-pulse">
                    <div className="h-40 bg-white/5 rounded-3xl w-full border border-white/10"></div>
                    <div className="h-40 bg-white/5 rounded-3xl w-full border border-white/10"></div>
                </div>
            ) : blogs.length === 0 ? (
                <ScrollReveal delay={0.2}>
                    <div className="text-center py-24 px-6 border border-white/10 rounded-[2.5rem] bg-white/5 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/10 to-transparent opacity-50"></div>
                        <div className="relative z-10 max-w-2xl mx-auto">
                            <div className="w-16 h-16 rounded-full bg-white/10 mx-auto mb-8 flex items-center justify-center backdrop-blur-md">
                                <span className="text-3xl">✍️</span>
                            </div>
                            <h2 className="text-4xl font-bold mb-4 tracking-tight group-hover:text-[var(--accent)] transition-colors">The ink is still drying.</h2>
                            <p className="text-white/60 text-xl font-light leading-relaxed">
                                I'm currently architecting some new thoughts. Check back soon for deep dives into tech, philosophy, and life outside the IDE.
                            </p>
                        </div>
                    </div>
                </ScrollReveal>
            ) : (
                <div className="grid gap-8">
                    {blogs.map((blog, index) => (
                        <ScrollReveal key={blog.id} delay={0.1 * index}>
                            <Link
                                to={`/blog/${blog.category}/${blog.slug}`}
                                className="group block p-8 md:p-12 border border-white/10 rounded-3xl bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)]/0 via-[var(--accent)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl" />

                                <div className="relative z-10">
                                    <div className="flex justify-between items-center mb-6 text-xs font-bold text-white/50 uppercase tracking-[0.2em]">
                                        <span className="text-[var(--accent)]">{blog.category}</span>
                                        <span>{blog.date || "Recent"}</span>
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight group-hover:text-[var(--accent)] transition-colors">{blog.title}</h2>
                                    <p className="text-white/60 text-lg md:text-xl leading-relaxed font-light">{blog.excerpt}</p>
                                </div>
                            </Link>
                        </ScrollReveal>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BlogList;
