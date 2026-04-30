/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Facebook, 
  Mail, 
  Code, 
  Layout, 
  Smartphone, 
  Database, 
  Palette, 
  Send, 
  ChevronRight,
  Monitor,
  Cpu,
  Layers,
  Download,
  CheckCircle
} from 'lucide-react';

// --- Sub-components ---

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-white/60 max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
    <div className="w-24 h-1 bg-gradient-to-r from-accent-cyan to-accent-purple mx-auto mt-6 rounded-full" />
  </div>
);

// --- Main App Component ---

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-accent-cyan z-50 origin-left" 
        style={{ scaleX }}
      />

      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-purple/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-cyan/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <Navbar />
      
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ServicesSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

function Navbar() {
  const whatsappUrl = "https://wa.me/8801878711347";
  return (
    <nav className="fixed top-0 w-full z-40 px-6 py-4 flex justify-between items-center glass border-b-0">
      <div className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-accent-cyan to-accent-purple bg-clip-text text-transparent">
        DEVSHUVO
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-white/70">
        <a href="#about" className="hover:text-accent-cyan transition-colors">About</a>
        <a href="#skills" className="hover:text-accent-cyan transition-colors">Skills</a>
        <a href="#services" className="hover:text-accent-cyan transition-colors">Services</a>
        <a href="#projects" className="hover:text-accent-cyan transition-colors">Projects</a>
        <a href="#contact" className="hover:text-accent-cyan transition-colors">Contact</a>
      </div>
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="px-6 py-2 rounded-full bg-accent-cyan text-navy-dark font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-accent-cyan/10"
      >
        Hire Me
      </a>
    </nav>
  );
}

function HeroSection() {
  const whatsappUrl = "https://wa.me/8801878711347";
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-20 relative overflow-hidden">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-accent-cyan font-mono text-sm tracking-widest uppercase mb-4 block"
          >
            Welcome to my digital space
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Hi, I'm <br />
            <span className="bg-gradient-to-r from-accent-cyan to-accent-purple bg-clip-text text-transparent">
              Shohidul Islam
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-lg leading-relaxed">
            I am a <span className="text-white font-semibold">Full Stack Web Developer</span>. 
            I build modern, responsive and user-friendly web applications with precision and passion.
          </p>
          <div className="flex flex-wrap gap-4">
            <motion.a 
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-accent-cyan text-navy-dark font-bold rounded-xl shadow-lg shadow-accent-cyan/20 flex items-center gap-2"
            >
              Hire Me <ChevronRight size={18} />
            </motion.a>
            <motion.a 
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-white/20 font-bold rounded-xl hover:bg-white/5 transition-all inline-flex items-center"
            >
              View Projects
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative perspective-1000 hidden md:block"
        >
          {/* 3D Visual "Code Card" using CSS */}
          <div className="relative w-full aspect-square preserve-3d rotate-x-12 animate-float">
            <div className="absolute inset-0 glass-card rounded-3xl p-8 flex flex-col gap-4 transform translate-z-10 bg-navy-light/40">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="font-mono text-sm md:text-base space-y-2">
                <p className="text-accent-purple">class <span className="text-accent-cyan">Developer</span> &#123;</p>
                <p className="pl-4 text-white/50">constructor() &#123;</p>
                <p className="pl-8 text-white"><span className="text-accent-purple">this</span>.name = <span className="text-yellow-400">"Shohidul"</span>;</p>
                <p className="pl-8 text-white"><span className="text-accent-purple">this</span>.skills = [<span className="text-yellow-400">"React"</span>, <span className="text-yellow-400">"Node"</span>];</p>
                <p className="pl-4 text-white/50">&#125;</p>
                <p className="pl-4 text-accent-cyan">buildSomethingAmazing() &#123;</p>
                <p className="pl-8 text-white/70 font-italic">// Turning coffee into code</p>
                <p className="pl-8 text-accent-purple">return <span className="text-white">new</span> Performance();</p>
                <p className="pl-4 text-accent-cyan">&#125;</p>
                <p className="text-accent-purple">&#125;</p>
              </div>
            </div>
            
            {/* Background floating shapes */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent-cyan/30 rounded-full blur-3xl animate-float-delayed" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent-purple/30 rounded-full blur-3xl animate-float" />
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-navy-light/30">
      <div className="container mx-auto">
        <SectionHeading subtitle="Crafting digital experiences with purpose.">
          About Me
        </SectionHeading>
        
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square glass-card rounded-2xl overflow-hidden relative group">
              <img 
                src="https://picsum.photos/seed/developer-shovo/800/800" 
                alt="Shohidul Islam Shuvo" 
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl shadow-3d max-w-[200px]">
              <span className="text-accent-cyan font-bold block text-2xl">Full Stack</span>
              <span className="text-white/60 text-sm">Certified Developer</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-semibold">Dedicated to <span className="text-accent-cyan">Clean Code</span> & Problem Solving</h3>
            <p className="text-white/70 leading-relaxed text-lg">
              Hello! I'm Shohidul Islam Shuvo. I recently completed an intensive 
              <span className="text-white font-medium"> Full Stack Web Development</span> course from 
              <span className="text-accent-purple font-semibold italic"> Creative IT Institute</span>, 
              where I honed my skills in modern web technologies.
            </p>
            <p className="text-white/70 leading-relaxed">
              My journey as a developer is fueled by curiosity and a commitment to excellence. 
              I focus on building intuitive, responsive, and performance-optimized web solutions. 
              Whether it's a sleek frontend or a complex backend architecture, I ensure every line 
              of code serves a clear purpose.
            </p>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent-cyan/10 rounded-lg text-accent-cyan">
                  <CheckCircle size={20} />
                </div>
                <span className="text-sm font-medium">Fast Learner</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent-purple/10 rounded-lg text-accent-purple">
                  <CheckCircle size={20} />
                </div>
                <span className="text-sm font-medium">Remote Ready</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent-cyan/10 rounded-lg text-accent-cyan">
                  <CheckCircle size={20} />
                </div>
                <span className="text-sm font-medium">Creative Mind</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent-purple/10 rounded-lg text-accent-purple">
                  <CheckCircle size={20} />
                </div>
                <span className="text-sm font-medium">24/7 Dedicated</span>
              </div>
            </div>
            <a 
              href="https://wa.me/8801878711347?text=Hi%20Shohidul,%20I'd%20like%20to%20request%20your%20resume." 
              target="_blank"
              rel="noreferrer"
              className="text-accent-cyan font-bold flex items-center gap-2 hover:gap-4 transition-all w-fit"
            >
              Download My Resume <Download size={18} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const skills = [
    { name: "HTML5", icon: <Layout className="text-orange-500" /> },
    { name: "CSS3", icon: <Palette className="text-blue-500" /> },
    { name: "JavaScript", icon: <Code className="text-yellow-400" /> },
    { name: "Bootstrap", icon: <Smartphone className="text-purple-500" /> },
    { name: "React", icon: <Monitor className="text-cyan-400" /> },
    { name: "Node.js", icon: <Layers className="text-green-500" /> },
    { name: "Express.js", icon: <Cpu className="text-white" /> },
    { name: "MongoDB", icon: <Database className="text-green-400" /> },
    { name: "Git & GitHub", icon: <Github className="text-white" /> },
    { name: "Responsive Design", icon: <Smartphone className="text-accent-cyan" /> },
  ];

  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="container mx-auto">
        <SectionHeading subtitle="My technical toolkit for building high-quality software.">
          Skills & Expertise
        </SectionHeading>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glass-card p-6 rounded-2xl flex flex-col items-center gap-4 text-center group"
            >
              <div className="p-4 bg-white/5 rounded-xl group-hover:bg-white/10 transition-colors">
                {skill.icon}
              </div>
              <span className="font-medium text-sm tracking-tight">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      title: "Landing Page Design",
      desc: "Creating high-converting, visually stunning landing pages that capture attention.",
      icon: <Palette className="w-10 h-10 text-accent-cyan" />
    },
    {
      title: "Responsive Website",
      desc: "Building websites that look perfect on every screen size from mobile to desktop.",
      icon: <Smartphone className="w-10 h-10 text-accent-cyan" />
    },
    {
      title: "Frontend Development",
      desc: "Transforming designs into interactive, accessible, and fast web interfaces.",
      icon: <Code className="w-10 h-10 text-accent-cyan" />
    },
    {
      title: "Full Stack App",
      desc: "Building complete web solutions with robust backends and dynamic frontends.",
      icon: <Database className="w-10 h-10 text-accent-cyan" />
    },
    {
      title: "Website Redesign",
      desc: "Modernizing legacy websites with contemporary design patterns and performance.",
      icon: <Layout className="w-10 h-10 text-accent-cyan" />
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-navy-light/10">
      <div className="container mx-auto">
        <SectionHeading subtitle="What I can do for your business or project.">
          My Services
        </SectionHeading>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-10 rounded-3xl group hover:shadow-2xl hover:shadow-accent-cyan/10 transition-all border border-white/5"
            >
              <div className="mb-6 transform transition-transform group-hover:scale-110 group-hover:rotate-6">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-white/60 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const projects = [
    {
      title: "Business Landing Page",
      desc: "A sleek, premium landing page for a modern startup with glassmorphism effects.",
      tags: ["React", "Tailwind", "Motion"],
      image: "https://picsum.photos/seed/biz-1/600/400"
    },
    {
      title: "E-Commerce Dashboard",
      desc: "Full stack administration panel with real-time data visualization and management.",
      tags: ["MongoDB", "Express", "Node"],
      image: "https://picsum.photos/seed/dash-1/600/400"
    },
    {
      title: "Creative Portfolio",
      desc: "An immersive 3D portfolio experience for creative professionals.",
      tags: ["React", "Three.js", "Framer"],
      image: "https://picsum.photos/seed/portfolio-1/600/400"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="container mx-auto">
        <SectionHeading subtitle="A selection of my recent works and experiments.">
          Featured Projects
        </SectionHeading>
        
        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="perspective-1000"
            >
              <motion.div 
                whileHover={{ rotateY: -10, rotateX: 5 }}
                className="group relative glass-card rounded-3xl overflow-hidden preserve-3d shadow-3d"
              >
                <div className="h-56 relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-navy-dark/40 group-hover:bg-transparent transition-all" />
                </div>
                <div className="p-8">
                  <div className="flex gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-mono font-bold px-3 py-1 glass rounded-full text-accent-cyan cursor-default">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-6">
                    {project.desc}
                  </p>
                  <a 
                    href="https://wa.me/8801878711347"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 rounded-xl border border-white/10 hover:bg-accent-cyan hover:text-navy-dark font-bold transition-all flex justify-center items-center gap-2"
                  >
                    Inquire Now <ChevronRight size={18} />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 bg-navy-light/10 relative">
      <div className="container mx-auto max-w-5xl">
        <SectionHeading subtitle="Ready to start a project? I'm just a message away.">
          Get In Touch
        </SectionHeading>
        
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold">Let's discuss your next <span className="text-accent-cyan">big idea</span>.</h3>
            <p className="text-white/60 leading-relaxed">
              I am currently available for freelance work and full-time positions. 
              If you have a project that needs some creative coding, don't hesitate to reach out!
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-accent-cyan">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-tighter">Email Me</p>
                  <p className="text-lg font-medium">contactwebcraft@gmail.com</p>
                </div>
              </div>
              <a 
                href="https://wa.me/8801878711347" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-6 group"
              >
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-accent-purple group-hover:bg-accent-purple/10 transition-colors">
                  <Smartphone size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-tighter">WhatsApp Me</p>
                  <p className="text-lg font-medium group-hover:text-accent-purple transition-colors">+880 1878-711347</p>
                </div>
              </a>
            </div>

            <div className="pt-8">
              <p className="text-sm text-white/40 uppercase tracking-tighter mb-6">Find me on</p>
              <div className="flex gap-4">
                <SocialLink href="https://github.com/shuvomdshuvo3333" icon={<Github size={20} />} label="Github" />
                <SocialLink href="#" icon={<Linkedin size={20} />} label="LinkedIn" />
                <SocialLink href="https://www.facebook.com/md.shuvo.shuvo.500784#" icon={<Facebook size={20} />} label="Facebook" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-10 rounded-3xl border border-white/5 shadow-3d"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-widest text-white/40">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 focus:border-accent-cyan outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-widest text-white/40">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 focus:border-accent-cyan outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-white/40">Subject</label>
                <input 
                  type="text" 
                  placeholder="How can I help you?" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 focus:border-accent-cyan outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-white/40">Message</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell me about your project..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 focus:border-accent-cyan outline-none transition-colors resize-none"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-accent-cyan to-accent-purple text-navy-dark font-bold rounded-xl shadow-lg flex items-center justify-center gap-3"
              >
                Send Message <Send size={18} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <motion.a
      href={href}
      title={label}
      whileHover={{ y: -5, scale: 1.1 }}
      className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors"
    >
      {icon}
    </motion.a>
  );
}


function Footer(){
  return false;
};

// --- No more custom SVGs needed ---
