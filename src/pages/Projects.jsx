import React from 'react';

const Projects = () => {
    // Import certificates using relative paths (Vite will handle the URL)
    const cert1Url = new URL('../eCertificate.pdf', import.meta.url).href;
    const cert2Url = new URL('../eCertificate1.pdf', import.meta.url).href;

    return (
        <div className="flex flex-col lg:flex-row gap-16">
            <div className="flex-1">
                <section className="mb-24" id="projects">
                    <div className="flex items-end gap-4 mb-12">
                        <h2 className="text-4xl md:text-5xl font-black tracking-tighter neon-glow">PROJECTS</h2>
                        <div className="h-px flex-1 bg-gradient-to-r from-primary/30 to-transparent mb-3"></div>
                    </div>
                    <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-12">

                        {/* Project 1 */}
                        <a href="https://github.com/kunal2tudu/Wedding-ai" target="_blank" rel="noopener noreferrer" className="block group project-card rounded-2xl overflow-hidden flex flex-col md:flex-row items-stretch hover:ring-2 hover:ring-primary/50 transition-all">
                            <div className="md:w-2/5 relative overflow-hidden bg-slate-800 h-64 md:h-auto">
                                <img alt="AI Wedding Planner interface" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAX7eGL-LOMKQ_qQt28s8CxGi_LYYe_fQklvYUZiyjt3UV8TpFu44y6dABHUN5AHs9D2oqiaa4G6yzBgWay7f7qP4qcIjbaQGSBfgRDbKxX-sT7Du2gGr5PQ-6f1MTEs5xL_AbhUEf6AvTRvubB2cygi56c-SkUcSk5N5h3_LlDQfMJN5a2WqUlhdzuj2wku24Y6-skBrUGhxN4j1AmNMUL-FPdtfx3z0R0e4scgso2uALSXd0ActKYkQ2J9m1YZ5F1QmyG5j_v2sAj" />
                                <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 to-transparent md:block hidden"></div>
                            </div>
                            <div className="p-10 md:w-3/5 flex flex-col justify-center">
                                <div className="flex gap-2 mb-4">
                                    <span className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary rounded-full text-[10px] font-bold uppercase tracking-widest">AI / LLM</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                    AI Wedding Planner <span className="material-symbols-outlined text-sm opacity-50 group-hover:opacity-100 transition-opacity">arrow_outward</span>
                                </h3>
                                <p className="text-slate-400 leading-relaxed mb-8">An intelligent ecosystem designed for seamless coordination. Powered by LLMs to automate vendor interactions, budgeting, and timeline generation for modern events.</p>
                                <div className="flex flex-wrap gap-4 mt-auto">
                                    <div className="flex items-center gap-2 text-xs font-mono text-primary bg-primary/5 px-3 py-1.5 rounded-md border border-primary/10">
                                        <span className="material-symbols-outlined text-sm">deployed_code</span> ReactJS
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-mono text-primary bg-primary/5 px-3 py-1.5 rounded-md border border-primary/10">
                                        <span className="material-symbols-outlined text-sm">terminal</span> Python
                                    </div>
                                </div>
                            </div>
                        </a>

                        {/* Project 2 */}
                        <a href="https://github.com/kunal2tudu/QUIZ404-MERN" target="_blank" rel="noopener noreferrer" className="block group project-card rounded-2xl overflow-hidden flex flex-col md:flex-row-reverse items-stretch hover:ring-2 hover:ring-primary/50 transition-all">
                            <div className="md:w-2/5 relative overflow-hidden bg-slate-800 h-64 md:h-auto">
                                <img alt="Interactive quiz platform" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2TxC_2NThx_nV9geCEj81YZmY_oU3HxJ5v1nEoNm7nydJ1jbiSwRbfWoyQiYgGcroe_Ox_vxLMU4LPVtG29lSSPfmB3w4GoaunWW8AyjCGKYxRXeVV-NI7q1dhHpdaFgI0s9aqnb4z4PfACFMwk0jpMkw0rH6uom8nMK6Y0Ld6XGlbGwSSR9U7dzoZ5jZpzsnJt0qaK_srMqwoOn0OSA9iMed2JmeDeaaqdZ6L1wOmi7pGqAvzgOIHXN7j-_PDh5l3VGixE3Cs9Xa" />
                                <div className="absolute inset-0 bg-gradient-to-l from-background-dark/80 to-transparent md:block hidden"></div>
                            </div>
                            <div className="p-10 md:w-3/5 flex flex-col justify-center">
                                <div className="flex gap-2 mb-4">
                                    <span className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary rounded-full text-[10px] font-bold uppercase tracking-widest">Ed-Tech</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                    Interactive Quiz & Assessment Platform <span className="material-symbols-outlined text-sm opacity-50 group-hover:opacity-100 transition-opacity">arrow_outward</span>
                                </h3>
                                <p className="text-slate-400 leading-relaxed mb-8">High-concurrency assessment engine featuring real-time synchronized leaderboards and dynamic question generation for educational excellence.</p>
                                <div className="flex flex-wrap gap-4 mt-auto">
                                    <div className="flex items-center gap-2 text-xs font-mono text-primary bg-primary/5 px-3 py-1.5 rounded-md border border-primary/10">
                                        <span className="material-symbols-outlined text-sm">hub</span> NodeJS
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-mono text-primary bg-primary/5 px-3 py-1.5 rounded-md border border-primary/10">
                                        <span className="material-symbols-outlined text-sm">storage</span> MongoDB
                                    </div>
                                </div>
                            </div>
                        </a>

                        {/* Project 3 */}
                        <a href="https://github.com/kunal2tudu/Campus-Event-and-Calander" target="_blank" rel="noopener noreferrer" className="block group project-card rounded-2xl overflow-hidden flex flex-col md:flex-row items-stretch hover:ring-2 hover:ring-primary/50 transition-all">
                            <div className="md:w-2/5 relative overflow-hidden bg-slate-900 h-64 md:h-auto flex items-center justify-center">
                                <span className="material-symbols-outlined text-8xl text-primary/10">event_available</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 to-transparent md:block hidden"></div>
                            </div>
                            <div className="p-10 md:w-3/5 flex flex-col justify-center">
                                <div className="flex gap-2 mb-4">
                                    <span className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary rounded-full text-[10px] font-bold uppercase tracking-widest">Enterprise</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                    Dynamic Event Management Portal <span className="material-symbols-outlined text-sm opacity-50 group-hover:opacity-100 transition-opacity">arrow_outward</span>
                                </h3>
                                <p className="text-slate-400 leading-relaxed mb-8">A robust portal for enterprise-scale event management. Features include role-based access control, automated ticketing, and detailed analytics dashboards.</p>
                                <div className="flex flex-wrap gap-4 mt-auto">
                                    <div className="flex items-center gap-2 text-xs font-mono text-primary bg-primary/5 px-3 py-1.5 rounded-md border border-primary/10">
                                        <span className="material-symbols-outlined text-sm">php</span> PHP
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-mono text-primary bg-primary/5 px-3 py-1.5 rounded-md border border-primary/10">
                                        <span className="material-symbols-outlined text-sm">database</span> MySQL
                                    </div>
                                </div>
                            </div>
                        </a>

                    </div>
                </section>

                <section className="mb-24" id="tech-stack">
                    <div className="flex items-end gap-4 mb-12">
                        <h2 className="text-4xl md:text-5xl font-black tracking-tighter neon-glow">TECH STACK</h2>
                        <div className="h-px flex-1 bg-gradient-to-r from-primary/30 to-transparent mb-3"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Tech Stack Sections - Repeated structure but concise */}
                        <div>
                            <h4 className="text-xs font-bold text-primary/60 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <span className="w-8 h-px bg-primary/30"></span> Languages
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { icon: 'data_object', name: 'C++' },
                                    { icon: 'coffee', name: 'Java' },
                                    { icon: 'code', name: 'C' },
                                    { icon: 'terminal', name: 'Python' },
                                    { icon: 'javascript', name: 'JavaScript' },
                                    { icon: 'php', name: 'PHP' }
                                ].map((item) => (
                                    <div key={item.name} className="tech-card p-4 rounded-xl flex items-center gap-4">
                                        <span className="material-symbols-outlined text-primary text-xl">{item.icon}</span>
                                        <span className="text-sm font-semibold tracking-wide">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-primary/60 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <span className="w-8 h-px bg-primary/30"></span> Frameworks
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { icon: 'html', name: 'HTML' },
                                    { icon: 'css', name: 'CSS' },
                                    { icon: 'deployed_code', name: 'ReactJS' },
                                    { icon: 'hub', name: 'NodeJS' }
                                ].map((item) => (
                                    <div key={item.name} className="tech-card p-4 rounded-xl flex items-center gap-4">
                                        <span className="material-symbols-outlined text-primary text-xl">{item.icon}</span>
                                        <span className="text-sm font-semibold tracking-wide">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-primary/60 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <span className="w-8 h-px bg-primary/30"></span> Tools & Platforms
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { icon: 'database', name: 'MySQL' },
                                    { icon: 'storage', name: 'MongoDB' },
                                    { icon: 'account_tree', name: 'Git' },
                                    { icon: 'source', name: 'Github' }
                                ].map((item) => (
                                    <div key={item.name} className="tech-card p-4 rounded-xl flex items-center gap-4">
                                        <span className="material-symbols-outlined text-primary text-xl">{item.icon}</span>
                                        <span className="text-sm font-semibold tracking-wide">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-primary/60 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <span className="w-8 h-px bg-primary/30"></span> Soft Skills
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { icon: 'psychology', name: 'Problem-Solving' },
                                    { icon: 'groups', name: 'Team Player' },
                                    { icon: 'assignment', name: 'Management' },
                                    { icon: 'dynamic_form', name: 'Adaptability' }
                                ].map((item) => (
                                    <div key={item.name} className="tech-card p-4 rounded-xl flex items-center gap-4">
                                        <span className="material-symbols-outlined text-primary text-xl">{item.icon}</span>
                                        <span className="text-sm font-semibold tracking-wide">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mb-24" id="education">
                    <div className="flex items-end gap-4 mb-16">
                        <h2 className="text-4xl md:text-5xl font-black tracking-tighter neon-glow">EDUCATION</h2>
                        <div className="h-px flex-1 bg-gradient-to-r from-primary/30 to-transparent mb-3"></div>
                    </div>
                    <div className="relative px-4">
                        <div className="absolute top-1/2 left-0 right-0 h-0.5 timeline-line -translate-y-1/2 hidden md:block"></div>
                        <div className="flex flex-col md:flex-row justify-between gap-12 relative z-10">
                            <div className="md:w-5/12 text-center md:text-left">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-background-dark border-4 border-primary shadow-[0_0_15px_rgba(17,180,212,0.5)] mb-6 mx-auto md:mx-0">
                                    <span className="material-symbols-outlined text-primary text-3xl">school</span>
                                </div>
                                <h4 className="text-xl font-bold mb-1">Lovely Professional University</h4>
                                <p className="text-primary text-sm font-bold tracking-widest mb-4">2023 — PRESENT</p>
                                <p className="text-slate-400 text-sm leading-relaxed max-w-sm mx-auto md:mx-0">Bachelor of Technology in Computer Science & Engineering. Focusing on advanced algorithms, cloud architecture, and full-stack systems.</p>
                            </div>
                            <div className="md:w-5/12 text-center md:text-right">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-background-dark border-4 border-primary/30 mb-6 mx-auto md:ml-auto md:mr-0">
                                    <span className="material-symbols-outlined text-primary/50 text-3xl">history_edu</span>
                                </div>
                                <h4 className="text-xl font-bold mb-1">DAV Public School</h4>
                                <p className="text-primary/60 text-sm font-bold tracking-widest mb-4">COMPLETED 2022</p>
                                <p className="text-slate-400 text-sm leading-relaxed max-w-sm mx-auto md:ml-auto md:mr-0">Completed Higher Secondary Education with a focus on Mathematics and Computer Science. Laid the foundational technical expertise.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div >

            <aside className="w-full lg:w-80 space-y-8">
                <div className="bg-card-dark rounded-2xl p-8 border border-primary/10 sticky top-32">
                    <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-8 flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg">military_tech</span> Achievements
                    </h4>
                    <div className="space-y-8">
                        <div className="relative pl-6 border-l border-primary/20">
                            <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(17,180,212,0.8)]"></div>
                            <h5 className="text-sm font-bold text-white mb-2">Coding Blocks CTF Rank 4</h5>
                            <p className="text-xs text-slate-400 leading-relaxed">Achieved 4th rank in an intensive Cybersecurity Capture The Flag competition among 200+ teams.</p>
                        </div>
                        <div className="relative pl-6 border-l border-white/5">
                            <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-white/20"></div>
                            <h5 className="text-sm font-bold text-white mb-2">Volunteer @ NGO</h5>
                            <p className="text-xs text-slate-400 leading-relaxed">Active participation in NGO initiatives, organizing food drives that fed many people and supported the community.</p>
                        </div>
                    </div>
                    <div className="mt-12 pt-12 border-t border-white/5">
                        <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">verified</span> Certifications
                        </h4>
                        <div className="space-y-4">
                            <a href={cert1Url} download className="flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/5 hover:border-primary/20 hover:bg-white/10 transition-all cursor-pointer group">
                                <div className="w-10 h-10 rounded-lg bg-background-dark flex items-center justify-center shrink-0">
                                    <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">download</span>
                                </div>
                                <div>
                                    <h6 className="text-xs font-bold leading-tight mb-0.5">Oracle Cloud Infrastructure 2025 Certified Networking Professional</h6>
                                    <p className="text-[10px] text-primary/60 uppercase tracking-tighter">Download Certificate</p>
                                </div>
                            </a>
                            <a href={cert2Url} download className="flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/5 hover:border-primary/20 hover:bg-white/10 transition-all cursor-pointer group">
                                <div className="w-10 h-10 rounded-lg bg-background-dark flex items-center justify-center shrink-0">
                                    <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">download</span>
                                </div>
                                <div>
                                    <h6 className="text-xs font-bold leading-tight mb-0.5">Oracle Cloud Infrastructure 2025 Certified Generative AI</h6>
                                    <p className="text-[10px] text-primary/60 uppercase tracking-tighter">Download Certificate</p>
                                </div>
                            </a>
                        </div>
                    </div>
                    <div className="mt-12">
                        <a href="/MYCV4.pdf" download className="block text-center w-full bg-primary text-background-dark py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:brightness-110 active:scale-[0.98] transition-all">
                            Resume
                        </a>
                    </div>
                </div>
            </aside>
        </div >
    );
};

export default Projects;
