import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import SEO from '../../utils/SEO';
import { fetchBlogBySlug } from '../../utils/blogUtils';
import ScrollReveal from '../../components/animations/ScrollReveal';

const BlogPost = () => {
    const { category, slug } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);

    const mockContent = `
What is life when you reduce it down to its core components? 

Unlike a codebase, there's no compiler to catch our logic errors before they deploy into reality. We live in production. Every decision, every routine, every workout at the gym, and every line of code we write shapes the overall architecture of who we are becoming.

### Finding Philosophy in Code

When I architect the Sandwich Queue Management system, I'm thinking about bottlenecks. When I trek Ali-Bedni, the bottlenecks aren't CPU threads—they are oxygen and willpower.

> The algorithms we learn in DSA often mirror the optimal ways to navigate human existence.

Life isn't a problem to be solved; it's a reality to be experienced. And sometimes, you just need to put on a Bollywood track, hit the gym, and let the system recalibrate.
  `;

    useEffect(() => {
        const loadBlog = async () => {
            setLoading(true);
            try {
                const data = await fetchBlogBySlug(slug);
                if (!data) {
                    setBlog({
                        title: slug.replace(/-/g, ' ').toUpperCase(),
                        excerpt: "An exploration into meaning, purpose, and existence.",
                        content: mockContent,
                        readTime: "6 min read",
                        date: "Oct 24, 2026"
                    });
                } else {
                    setBlog(data);
                }
            } catch {
                setBlog(null);
            }
            setLoading(false);
        };
        loadBlog();
    }, [slug]);

    if (loading) return (
        <div className="p-8 max-w-3xl mx-auto min-h-screen pt-32 animate-pulse space-y-6">
            <div className="h-16 bg-white/5 rounded-2xl w-3/4"></div>
            <div className="h-4 bg-white/5 rounded w-1/4 mb-16"></div>
            <div className="h-6 bg-white/5 rounded w-full"></div>
            <div className="h-6 bg-white/5 rounded w-full"></div>
            <div className="h-6 bg-white/5 rounded w-5/6"></div>
        </div>
    );

    if (!blog) return <div className="p-8 text-center mt-32 text-xl font-light text-white/50">Post not found. <Link to="/blog" className="text-[var(--accent)] underline ml-2 hover:text-white transition-colors">Go back.</Link></div>;

    return (
        <div className="p-8 max-w-4xl mx-auto min-h-screen pt-16 pb-32">
            <SEO
                title={blog.title}
                description={blog.excerpt}
                image={blog.coverImage}
                url={`https://rushikeshnarwade.com/blog/${category}/${slug}`}
                type="article"
            />

            <ScrollReveal>
                <Link to="/blog" className="inline-flex items-center text-xs font-bold tracking-[0.2em] text-white/40 uppercase hover:text-[var(--accent)] transition-colors mb-16 px-4 py-2 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm">
                    ← Back to writings
                </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
                <div className="flex gap-4 text-sm font-bold tracking-[0.2em] text-[var(--accent)] mb-8 uppercase">
                    <span>{blog.readTime || "5 min read"}</span>
                    <span className="text-white/20">•</span>
                    <span>{category}</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black mb-12 tracking-tighter leading-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-white/60">{blog.title}</h1>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="w-full h-px bg-gradient-to-r from-[var(--accent)]/50 to-transparent mb-16" />

            <ScrollReveal delay={0.3}>
                <div className="prose prose-invert prose-xl max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[var(--accent)] prose-a:no-underline hover:prose-a:underline prose-blockquote:border-l-[var(--accent)] prose-blockquote:bg-white/5 prose-blockquote:py-4 prose-blockquote:px-8 prose-blockquote:rounded-r-xl prose-blockquote:border-l-4 prose-blockquote:text-white/80 prose-blockquote:font-light">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {blog.content}
                    </ReactMarkdown>
                </div>
            </ScrollReveal>
        </div>
    );
};

export default BlogPost;
