import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    // Import certificates using relative paths (Vite will handle the URL)
    // Note: Ensure the file 'eCertificate1.pdf' has no trailing spaces in filename
    const cert1Url = new URL('../eCertificate.pdf', import.meta.url).href;
    const cert2Url = new URL('../eCertificate1.pdf', import.meta.url).href;

    const certifications = [
        {
            title: "Oracle Cloud Infrastructure 2025 Certified Networking Professional",
            issuer: "Oracle",
            date: "2025",
            image: "/OCI25NWOCP.jpg",
            link: cert1Url,
            pdf: cert1Url
        },
        {
            title: "Oracle Cloud Infrastructure 2025 Certified Generative AI",
            issuer: "Oracle",
            date: "2025",
            image: "/OCI25GAIOCP.jpg",
            link: cert2Url,
            pdf: cert2Url
        }
    ];

    return (
        <>
            <section className="flex flex-col items-center text-center gap-8 py-12">
                <div className="relative">
                    <div className="absolute -inset-10 bg-primary/10 blur-[100px] rounded-full"></div>
                    <h1 className="relative text-6xl md:text-9xl font-black tracking-tighter neon-glow leading-[0.9] mb-4">
                        KUNAL<br />TUDU
                    </h1>
                </div>
                <div className="max-w-2xl mx-auto space-y-6">
                    <h2 className="text-primary text-xs md:text-sm font-bold tracking-[0.4em] uppercase inline-block border-b-2 border-primary/20 pb-2">Full-Stack Engineer</h2>
                    <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-medium">
                        I’m a Computer Science Engineering student and full-stack developer with experience in React, Node.js, PHP, Python, and modern databases. I focus on building scalable, efficient web applications, combining solid backend logic, problem-solving skills, and performance-driven UI development to deliver reliable, user-friendly software.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full max-w-sm">
                    <Link to="/projects" className="flex-1 bg-primary text-background-dark px-8 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-primary/20">
                        Projects <span className="material-symbols-outlined text-sm">south</span>
                    </Link>
                    <a href="/MYCV4.pdf" download className="flex-1 border border-white/10 text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-white/5 transition-all text-center">
                        Resume
                    </a>
                </div>
            </section>

            <section className="mt-24">
                <div className="flex items-center gap-4 mb-12">
                    <h3 className="text-3xl font-bold whitespace-nowrap">Selected Projects</h3>
                    <div className="h-px w-full bg-gradient-to-r from-primary/30 to-transparent"></div>
                    <span className="text-primary font-mono text-sm">01</span>
                </div>
                <div className="grid gap-8">
                    <div className="group bg-card-dark rounded-2xl overflow-hidden border border-white/5 card-glow transition-all duration-500">
                        <div className="flex flex-col md:flex-row">
                            <div className="relative w-full md:w-2/5 aspect-video md:aspect-square bg-slate-900 overflow-hidden">
                                <img alt="AI Wedding Planner Preview" className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAX7eGL-LOMKQ_qQt28s8CxGi_LYYe_fQklvYUZiyjt3UV8TpFu44y6dABHUN5AHs9D2oqiaa4G6yzBgWay7f7qP4qcIjbaQGSBfgRDbKxX-sT7Du2gGr5PQ-6f1MTEs5xL_AbhUEf6AvTRvubB2cygi56c-SkUcSk5N5h3_LlDQfMJN5a2WqUlhdzuj2wku24Y6-skBrUGhxN4j1AmNMUL-FPdtfx3z0R0e4scgso2uALSXd0ActKYkQ2J9m1YZ5F1QmyG5j_v2sAj" />
                                <div className="absolute inset-0 bg-gradient-to-r from-card-dark/0 via-card-dark/20 to-card-dark"></div>
                            </div>
                            <div className="p-8 md:w-3/5 flex flex-col justify-center">
                                <div className="flex gap-2 mb-4">
                                    <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-[10px] font-bold uppercase tracking-widest">AI / LLM</span>
                                </div>
                                <h4 className="text-2xl font-bold mb-3">AI Wedding Planner</h4>
                                <p className="text-slate-400 mb-8 max-w-lg">An intelligent platform utilizing LLMs for seamless event coordination, personalized scheduling, and automated vendor management.</p>
                                <div className="flex items-center justify-between mt-auto">
                                    <div className="flex gap-4">
                                        <span className="text-xs text-primary font-mono flex items-center gap-1"><span className="size-1 bg-primary rounded-full"></span> ReactJS</span>
                                        <span className="text-xs text-primary font-mono flex items-center gap-1"><span className="size-1 bg-primary rounded-full"></span> Python</span>
                                    </div>
                                    <a href="https://github.com/kunal2tudu/Wedding-ai" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary flex items-center gap-2 text-sm font-bold transition-colors">
                                        View Project <span className="material-symbols-outlined text-sm">arrow_outward</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="group bg-card-dark rounded-2xl overflow-hidden border border-white/5 card-glow transition-all duration-500">
                        <div className="flex flex-col md:flex-row-reverse">
                            <div className="relative w-full md:w-2/5 aspect-video md:aspect-square bg-slate-900 overflow-hidden">
                                <img alt="Quiz Platform Interface" className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2TxC_2NThx_nV9geCEj81YZmY_oU3HxJ5v1nEoNm7nydJ1jbiSwRbfWoyQiYgGcroe_Ox_vxLMU4LPVtG29lSSPfmB3w4GoaunWW8AyjCGKYxRXeVV-NI7q1dhHpdaFgI0s9aqnb4z4PfACFMwk0jpMkw0rH6uom8nMK6Y0Ld6XGlbGwSSR9U7dzoZ5jZpzsnJt0qaK_srMqwoOn0OSA9iMed2JmeDeaaqdZ6L1wOmi7pGqAvzgOIHXN7j-_PDh5l3VGixE3Cs9Xa" />
                                <div className="absolute inset-0 bg-gradient-to-l from-card-dark/0 via-card-dark/20 to-card-dark"></div>
                            </div>
                            <div className="p-8 md:w-3/5 flex flex-col justify-center">
                                <div className="flex gap-2 mb-4">
                                    <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-[10px] font-bold uppercase tracking-widest">Education</span>
                                </div>
                                <h4 className="text-2xl font-bold mb-3">Interactive Quiz & Assessment Platform</h4>
                                <p className="text-slate-400 mb-8 max-w-lg">Advanced testing engine featuring real-time leaderboards, dynamic question branching, and high-concurrency performance optimization.</p>
                                <div className="flex items-center justify-between mt-auto">
                                    <div className="flex gap-4">
                                        <span className="text-xs text-primary font-mono flex items-center gap-1"><span className="size-1 bg-primary rounded-full"></span> NodeJS</span>
                                        <span className="text-xs text-primary font-mono flex items-center gap-1"><span className="size-1 bg-primary rounded-full"></span> MongoDB</span>
                                    </div>
                                    <a href="https://github.com/kunal2tudu/QUIZ404-MERN" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary flex items-center gap-2 text-sm font-bold transition-colors">
                                        View Project <span className="material-symbols-outlined text-sm">arrow_outward</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="group bg-card-dark rounded-2xl overflow-hidden border border-white/5 card-glow transition-all duration-500">
                        <div className="flex flex-col md:flex-row">
                            <div className="relative w-full md:w-2/5 aspect-video md:aspect-square bg-slate-900 flex items-center justify-center overflow-hidden">
                                <span className="material-symbols-outlined text-8xl text-primary/10 absolute">event_note</span>
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
                                <div className="absolute inset-0 bg-gradient-to-r from-card-dark/0 via-card-dark/20 to-card-dark"></div>
                            </div>
                            <div className="p-8 md:w-3/5 flex flex-col justify-center">
                                <div className="flex gap-2 mb-4">
                                    <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-[10px] font-bold uppercase tracking-widest">SaaS</span>
                                </div>
                                <h4 className="text-2xl font-bold mb-3">Dynamic Event Management Portal</h4>
                                <p className="text-slate-400 mb-8 max-w-lg">A robust administrative and public-facing portal designed for large-scale event orchestration and secure user registration workflows.</p>
                                <div className="flex items-center justify-between mt-auto">
                                    <div className="flex gap-4">
                                        <span className="text-xs text-primary font-mono flex items-center gap-1"><span className="size-1 bg-primary rounded-full"></span> PHP</span>
                                        <span className="text-xs text-primary font-mono flex items-center gap-1"><span className="size-1 bg-primary rounded-full"></span> MySQL</span>
                                    </div>
                                    <a href="https://github.com/kunal2tudu/Campus-Event-and-Calander" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary flex items-center gap-2 text-sm font-bold transition-colors">
                                        View Project <span className="material-symbols-outlined text-sm">arrow_outward</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mt-24">
                <div className="flex items-center gap-4 mb-12">
                    <h3 className="text-3xl font-bold whitespace-nowrap">Technical Stack</h3>
                    <div className="h-px w-full bg-gradient-to-r from-primary/30 to-transparent"></div>
                    <span className="text-primary font-mono text-sm">02</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h4 className="text-xs font-bold text-primary tracking-[0.2em] uppercase mb-6 flex items-center gap-2">
                            <span className="size-1.5 bg-primary rounded-full"></span> Languages
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { icon: 'data_object', name: 'C++' },
                                { icon: 'coffee', name: 'Java' },
                                { icon: 'code', name: 'C' },
                                { icon: 'terminal', name: 'Python' },
                                { icon: 'javascript', name: 'JavaScript' },
                                { icon: 'php', name: 'PHP' }
                            ].map((tech) => (
                                <div key={tech.name} className="tech-card p-4 rounded-xl flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary text-xl">{tech.icon}</span>
                                    <span className="text-sm font-medium">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="text-xs font-bold text-primary tracking-[0.2em] uppercase mb-6 flex items-center gap-2">
                            <span className="size-1.5 bg-primary rounded-full"></span> Frameworks
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { icon: 'html', name: 'HTML' },
                                { icon: 'css', name: 'CSS' },
                                { icon: 'deployed_code', name: 'ReactJS' },
                                { icon: 'hub', name: 'NodeJS' }
                            ].map((tech) => (
                                <div key={tech.name} className="tech-card p-4 rounded-xl flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary text-xl">{tech.icon}</span>
                                    <span className="text-sm font-medium">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="text-xs font-bold text-primary tracking-[0.2em] uppercase mb-6 flex items-center gap-2">
                            <span className="size-1.5 bg-primary rounded-full"></span> Tools & Platforms
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { icon: 'database', name: 'MySQL' },
                                { icon: 'storage', name: 'MongoDB' },
                                { icon: 'account_tree', name: 'Git' },
                                { icon: 'source', name: 'Github' }
                            ].map((tech) => (
                                <div key={tech.name} className="tech-card p-4 rounded-xl flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary text-xl">{tech.icon}</span>
                                    <span className="text-sm font-medium">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="text-xs font-bold text-primary tracking-[0.2em] uppercase mb-6 flex items-center gap-2">
                            <span className="size-1.5 bg-primary rounded-full"></span> Soft Skills
                        </h4>
                        <div className="grid grid-cols-1 gap-3">
                            {[
                                { icon: 'psychology', name: 'Problem-Solving' },
                                { icon: 'groups', name: 'Team Player' },
                                { icon: 'assignment', name: 'Project Management' },
                                { icon: 'dynamic_form', name: 'Adaptability' }
                            ].map((skill) => (
                                <div key={skill.name} className="tech-card p-4 rounded-xl flex items-center gap-4">
                                    <div className="bg-primary/10 p-2 rounded-lg">
                                        <span className="material-symbols-outlined text-primary text-xl">{skill.icon}</span>
                                    </div>
                                    <span className="text-sm font-medium">{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="mt-24">
                <div className="flex items-center gap-4 mb-12">
                    <h3 className="text-3xl font-bold whitespace-nowrap">Certifications</h3>
                    <div className="h-px w-full bg-gradient-to-r from-primary/30 to-transparent"></div>
                    <span className="text-primary font-mono text-sm">03</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {certifications.map((cert, index) => (
                        <div key={index} className="group relative bg-card-dark rounded-2xl overflow-hidden border border-white/5 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1">
                            <div className="aspect-[4/3] bg-slate-900 relative overflow-hidden">
                                {/* Placeholder for certificate image - replace src with actual image */}
                                <div className="absolute inset-0 flex items-center justify-center bg-slate-800 text-slate-600">
                                    <span className="material-symbols-outlined text-5xl">workspace_premium</span>
                                </div>
                                {cert.image && (
                                    <img
                                        src={cert.image}
                                        alt={cert.title}
                                        className="w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 absolute inset-0"
                                    />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-card-dark via-transparent to-transparent opacity-80"></div>
                            </div>

                            <div className="p-6 relative">
                                <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2 block">{cert.issuer}</span>
                                <h4 className="text-xl font-bold mb-4 line-clamp-2">{cert.title}</h4>

                                <div className="flex gap-3 mt-4">
                                    <a
                                        href={cert.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all"
                                    >
                                        View <span className="material-symbols-outlined text-[16px]">visibility</span>
                                    </a>
                                    <a
                                        href={cert.pdf}
                                        download
                                        className="flex-1 bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all"
                                    >
                                        Download <span className="material-symbols-outlined text-[16px]">download</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mt-32 bg-primary rounded-3xl p-12 text-background-dark relative overflow-hidden group">
                <div className="absolute -right-24 -top-24 size-96 bg-white/20 blur-[80px] rounded-full group-hover:scale-110 transition-transform duration-1000"></div>
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-12">
                    <div className="space-y-4">
                        <h3 className="text-5xl font-black tracking-tight leading-none">Ready to start<br />a project?</h3>
                        <p className="font-bold text-xl opacity-80 max-w-sm">I'm currently looking for internships and freelance collaborations.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/contact" className="bg-background-dark text-white px-10 py-5 rounded-full font-black text-sm active:scale-95 hover:brightness-125 transition-all inline-block text-center">
                            GET IN TOUCH
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
