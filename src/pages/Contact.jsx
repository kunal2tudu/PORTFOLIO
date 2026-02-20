import React from 'react';
import { Link } from 'react-router-dom';

const Contact = () => {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [status, setStatus] = React.useState(null); // { type: 'success' | 'error', message: '' }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear status when user types
        if (status) setStatus(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus(null);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setStatus({ type: 'success', message: 'Message sent successfully! I will get back to you soon.' });
                setFormData({ name: '', email: '', subject: '', message: '' });
            } else {
                setStatus({ type: 'error', message: data.message || 'Something went wrong. Please try again.' });
            }
        } catch (error) {
            setStatus({ type: 'error', message: 'Failed to connect to the server. Please ensure the backend is running.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen selection:bg-primary selection:text-background-dark circuit-bg font-sans bg-background-dark text-white">
            <style>{`
                .circuit-bg {
                    background-image: radial-gradient(circle at 2px 2px, rgba(17, 180, 212, 0.05) 1px, transparent 0);
                    background-size: 32px 32px;
                }
                .glass-panel {
                    background: rgba(18, 29, 33, 0.7);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                }
            `}</style>

            <nav className="fixed top-0 left-0 right-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-white/5">
                <div className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
                    <Link className="flex items-center gap-3" to="/">
                        <div className="text-primary flex items-center justify-center bg-primary/10 p-2 rounded-lg">
                            <span className="material-symbols-outlined text-2xl">terminal</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight">Kunal Tudu</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        <Link to="/" className="text-slate-400 hover:text-white text-sm font-medium transition-colors">Home</Link>
                    </div>
                </div>
            </nav>

            <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <section className="space-y-12">
                        <div className="space-y-6">
                            <h2 className="text-primary text-xs font-bold tracking-[0.4em] uppercase inline-block border-b-2 border-primary/20 pb-2">Get in touch</h2>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">LET'S<br />CONNECT.</h1>
                            <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-md">
                                Have a project in mind or just want to chat? I'm always open to discussing new opportunities and creative ideas.
                            </p>
                        </div>
                        <div className="space-y-8">
                            <div className="group flex items-center gap-6 p-4 rounded-2xl transition-all duration-300 hover:bg-white/5">
                                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <span className="material-symbols-outlined">mail</span>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Email Me</p>
                                    <a className="text-xl font-bold hover:text-primary transition-colors" href="mailto:kunaltudu2@gmail.com">kunaltudu2@gmail.com</a>
                                </div>
                            </div>
                            <div className="group flex items-center gap-6 p-4 rounded-2xl transition-all duration-300 hover:bg-white/5">
                                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <span className="material-symbols-outlined">call</span>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Call Me</p>
                                    <a className="text-xl font-bold hover:text-primary transition-colors" href="tel:+918404810324">+91 8404810324</a>
                                </div>
                            </div>
                            <div className="group flex items-center gap-6 p-4 rounded-2xl transition-all duration-300 hover:bg-white/5">
                                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <span className="material-symbols-outlined">location_on</span>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Location</p>
                                    <p className="text-xl font-bold">Punjab, IN</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 pt-6">
                            <a className="flex items-center justify-center p-3 rounded-full border border-white/10 text-slate-400 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300" href="https://www.linkedin.com/in/kunal-tudu-2144432a1/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                                <svg className="size-6 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
                            </a>
                            <a className="flex items-center justify-center p-3 rounded-full border border-white/10 text-slate-400 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300" href="https://github.com/kunal2tudu" target="_blank" rel="noopener noreferrer" title="GitHub">
                                <svg className="size-6 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
                            </a>
                        </div>
                    </section>
                    <section className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden group">
                        <div className="absolute -top-24 -right-24 size-48 bg-primary/20 blur-[60px] rounded-full"></div>
                        <div className="relative z-10 space-y-8">
                            {status && (
                                <div className={`p-4 rounded-xl text-sm font-medium ${status.type === 'success'
                                    ? 'bg-green-500/10 text-green-500 border border-green-500/20'
                                    : 'bg-red-500/10 text-red-500 border border-red-500/20'
                                    }`}>
                                    {status.message}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Your Name</label>
                                        <input
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            disabled={isSubmitting}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 disabled:opacity-50"
                                            placeholder="John Doe"
                                            type="text"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Your Email</label>
                                        <input
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            disabled={isSubmitting}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 disabled:opacity-50"
                                            placeholder="john@example.com"
                                            type="email"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Subject</label>
                                    <input
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 disabled:opacity-50"
                                        placeholder="Project Inquiry"
                                        type="text"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        disabled={isSubmitting}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 resize-none disabled:opacity-50"
                                        placeholder="Hi Kunal, I'd like to talk about..."
                                        rows="6"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-primary text-background-dark py-5 rounded-xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_30px_rgba(17,180,212,0.3)] disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            Sending...
                                            <span className="size-4 border-2 border-background-dark/30 border-t-background-dark rounded-full animate-spin"></span>
                                        </>
                                    ) : (
                                        <>
                                            Send Message
                                            <span className="material-symbols-outlined text-sm">send</span>
                                        </>
                                    )}
                                </button>
                            </form>

                            <p className="text-center text-[10px] text-slate-500 uppercase tracking-widest">
                                Estimated response time: &lt; 24 hours
                            </p>
                        </div>
                    </section>
                </div>
            </main>

            <footer className="mt-auto px-6 pb-12 max-w-7xl mx-auto">
                <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-3">
                        <div className="text-primary bg-primary/10 p-2 rounded-lg">
                            <span className="material-symbols-outlined text-xl">terminal</span>
                        </div>
                        <span className="text-lg font-bold tracking-tight">Kunal Tudu</span>
                    </div>
                    <p className="text-[10px] text-slate-600 uppercase tracking-[0.5em] font-medium">
                        © 2024 DIGITAL ARCHITECT • PUNJAB, IN
                    </p>
                    <div className="flex gap-8 text-slate-500 font-bold uppercase text-[10px] tracking-widest">
                        <a className="hover:text-primary transition-colors" href="https://www.linkedin.com/in/kunal-tudu-2144432a1/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a className="hover:text-primary transition-colors" href="https://github.com/kunal2tudu" target="_blank" rel="noopener noreferrer">GitHub</a>
                        <a className="hover:text-primary transition-colors" href="#">Privacy</a>
                        <a className="hover:text-primary transition-colors" href="#">Terms</a>
                    </div>
                </div>
            </footer>

            <div className="fixed bottom-6 right-6 bg-card-dark/60 backdrop-blur-xl px-5 py-3 rounded-full border border-white/10 flex items-center gap-3 shadow-2xl z-50">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Ready for Work</span>
            </div>
        </div>
    );
};

export default Contact;
