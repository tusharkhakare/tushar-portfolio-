import { useState, useEffect } from 'react';
import { signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';
import SEO from '../../utils/SEO';

const AdminDashboard = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loginError, setLoginError] = useState('');

    // Form State
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('philosophy');
    const [excerpt, setExcerpt] = useState('');
    const [readTime, setReadTime] = useState('5 min read');
    const [content, setContent] = useState('');
    const [published, setPublished] = useState(true);
    const [submitStatus, setSubmitStatus] = useState('');

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const handleLogin = async () => {
        setLoginError('');
        try {
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);

            // VERIFY VIA FIRESTORE RULES
            // We query for unpublished blogs. The security rules ONLY allow the admin to read unpublished blogs.
            // If this user is not the admin UID in the rules, this query will throw a permission denied error.
            try {
                const q = query(collection(db, 'blogs'), where('published', '==', false));
                await getDocs(q);
                // If we reach here, the rules allowed the operation. They are verified admin.
            } catch (ruleError) {
                // Rules rejected the query. Not an admin!
                await signOut(auth);
                setLoginError('Access Denied: Your Google account is not a verified admin in the Firestore rules.');
            }
        } catch (error) {
            setLoginError('Authentication failed. Please try again.');
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
    };

    const generateSlug = (str) => {
        return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitStatus('Submitting...');
        try {
            const slug = generateSlug(title);
            const blogData = {
                title,
                slug,
                category,
                excerpt,
                content,
                readTime,
                published,
                date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                createdAt: serverTimestamp(),
                tags: []
            };

            await addDoc(collection(db, 'blogs'), blogData);
            setSubmitStatus({ type: 'success', text: '✅ Blog successfully published!' });

            // Clear form
            setTitle('');
            setExcerpt('');
            setContent('');

            // Auto-hide feedback after 4 seconds
            setTimeout(() => setSubmitStatus(''), 4000);
        } catch (error) {
            console.error(error);
            setSubmitStatus({ type: 'error', text: `❌ Submission Failed: ${error.message} (Check your admin permissions)` });
        }
    };

    if (loading) return <div className="p-8 mt-20 text-center">Loading Admin...</div>;

    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen px-6">
                <SEO title="Admin Login" />
                <div className="w-full max-w-md p-8 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-md">
                    <h1 className="text-3xl font-bold mb-6 text-center">Admin Login</h1>
                    <p className="text-center text-white/60 mb-8 font-light leading-relaxed">
                        Authentication is verified securely via Firestore security rules. Ensure your Google account's UID is whitelisted.
                    </p>
                    {loginError && <p className="text-red-400 text-sm mb-4 text-center">{loginError}</p>}
                    <button onClick={handleLogin} className="w-full py-4 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-white/90 transition-colors">
                        <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" /></svg>
                        Sign in with Google
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-4xl mx-auto min-h-screen pt-24 pb-32">
            <SEO title="Admin Dashboard" />
            <div className="flex justify-between items-center border-b border-white/10 pb-6 mb-8">
                <h1 className="text-4xl font-bold tracking-tight">Create Blog Post</h1>
                <button onClick={handleLogout} className="px-5 py-2 text-sm font-bold bg-white/5 rounded-full border border-white/10 hover:bg-white/10 transition-colors">
                    Log out
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {submitStatus && (
                    <div className={`p-5 border rounded-xl font-bold flex items-center gap-2 ${submitStatus.type === 'success' ? 'bg-green-500/10 border-green-500/50 text-green-400' : 'bg-red-500/10 border-red-500/50 text-red-400'}`}>
                        {submitStatus.text}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-white/70 mb-2">Title</label>
                        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-[var(--accent)] focus:outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-white/70 mb-2">Category</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-[var(--accent)] focus:outline-none">
                            <option value="philosophy">Philosophy</option>
                            <option value="tech">Tech</option>
                            <option value="life">Life</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">Short Excerpt (shows in list)</label>
                    <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} required rows="2" className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-[var(--accent)] focus:outline-none"></textarea>
                </div>

                <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">Read Time Estimate</label>
                    <input type="text" value={readTime} onChange={(e) => setReadTime(e.target.value)} required className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-[var(--accent)] focus:outline-none" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">Markdown Content</label>
                    <textarea value={content} onChange={(e) => setContent(e.target.value)} required rows="15" placeholder="Write your post in Markdown..." className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-[var(--accent)] focus:outline-none font-mono text-sm leading-relaxed"></textarea>
                </div>

                <div className="flex items-center gap-3 py-2">
                    <input type="checkbox" id="published" checked={published} onChange={(e) => setPublished(e.target.checked)} className="w-5 h-5 accent-[var(--accent)]" />
                    <label htmlFor="published" className="text-white/80 font-medium">Publish immediately (Publicly visible)</label>
                </div>

                <button type="submit" className="w-full py-5 mt-4 bg-[var(--accent)] text-white rounded-xl font-bold text-lg hover:bg-[var(--accent)]/80 transition-colors">
                    Publish to Production
                </button>
            </form>
        </div>
    );
};

export default AdminDashboard;
