import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useInView, AnimatePresence } from 'motion/react';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronDown,
  Code2,
  Database,
  Terminal,
  Server,
  Cpu,
  Globe,
  Send,
  MapPin,
  Calendar,
  Briefcase,
  Layers
} from 'lucide-react';
import { PROJECTS, EXPERIENCES, SKILLS } from './constants';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-4' : 'bg-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a
          href="#home"
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold font-mono tracking-tighter"
        >
          <span className="text-accent">{"<"}</span>
          Azmath Ali
          <span className="text-accent">{"/>"}</span>
        </motion.a>

        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              whileHover={{ scale: 1.1, color: '#3b82f6' }}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="glass px-6 py-2 rounded-full text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-all"
        >
          Resume
        </motion.button>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center relative px-6 overflow-hidden mesh-background">
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6B4F4F]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#A98467]/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-bold tracking-widest uppercase mb-6 text-accent">
            Full Stack Engineer
          </span>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 leading-tight">
            Building the <span className="text-gradient">Future</span> of Web Systems
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            I'm Mohammad Azmath Ali, a Backend Lead and Full Stack Engineer specializing in high-performance architectures, real-time systems, and scalable web applications.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-accent text-accent-foreground rounded-xl font-bold text-lg shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all"
          >
            View Projects
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 glass rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="text-muted-foreground" />
      </motion.div>
    </section>
  );
};

interface ProjectCardProps {
  project: any;
  index: number;
  onOpen: (p: any) => void;
  key?: string;
}

const ProjectCard = ({ project, index, onOpen }: ProjectCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass rounded-3xl p-8 glass-hover group relative overflow-hidden cursor-pointer"
      onClick={() => onOpen(project)}
    >
      <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
        <Layers size={80} />
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <span className="text-xs font-mono text-accent uppercase tracking-widest">{project.date}</span>
          <div className="flex gap-3">
            <motion.a
              whileHover={{ scale: 1.2, color: '#3b82f6' }}
              href="#"
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={20} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, color: '#3b82f6' }}
              href="#"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={20} />
            </motion.a>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
        <p className="text-muted-foreground mb-6 line-clamp-3 group-hover:text-foreground transition-colors">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.techStack.slice(0, 4).map((tech: string) => (
            <span key={tech} className="px-3 py-1 rounded-full bg-[#6B4F4F]/5 text-[10px] font-bold uppercase tracking-wider border border-[#6B4F4F]/10 text-[#6B4F4F]">
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="px-3 py-1 rounded-full bg-[#6B4F4F]/5 text-[10px] font-bold uppercase tracking-wider border border-[#6B4F4F]/10 text-[#6B4F4F]">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        <motion.button
          whileHover={{ x: 5 }}
          className="flex items-center gap-2 text-sm font-bold text-accent group/btn"
        >
          View Details <ExternalLink size={14} className="group-hover/btn:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }: { project: any, onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center px-6 py-12"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-[#FAF7F2]/80 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="glass w-full max-w-4xl max-h-[80vh] overflow-y-auto rounded-[40px] p-8 md:p-12 relative z-10"
      >
        <button
          onClick={onClose}
          className="absolute top-8 right-8 p-2 glass rounded-full hover:bg-accent hover:text-accent-foreground transition-all"
        >
          <ChevronDown className="rotate-180" />
        </button>

        <div className="mb-10">
          <span className="text-xs font-mono text-accent uppercase tracking-widest mb-4 block">{project.date}</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">{project.title}</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">{project.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <Terminal size={24} className="text-accent" /> Key Features
            </h3>
            <ul className="space-y-4">
              {project.details.map((detail: string, i: number) => (
                <li key={i} className="text-muted-foreground flex gap-4 leading-relaxed">
                  <span className="text-accent mt-2 shrink-0 w-2 h-2 rounded-full bg-accent" />
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <Code2 size={20} className="text-accent" /> Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech: string) => (
                  <span key={tech} className="px-3 py-1.5 rounded-xl bg-[#6B4F4F]/5 border border-[#6B4F4F]/10 text-xs font-bold uppercase tracking-wider text-[#6B4F4F]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-[#6B4F4F]/10">
              <h3 className="text-xl font-bold mb-6">Links</h3>
              <div className="flex flex-col gap-4">
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="flex items-center gap-3 text-sm font-bold text-accent"
                >
                  <Github size={18} /> View Source Code
                </motion.a>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="flex items-center gap-3 text-sm font-bold text-accent"
                >
                  <ExternalLink size={18} /> Live Demonstration
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="mb-20 text-center">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Featured <span className="text-gradient">Work</span></h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          A collection of systems I've architected and built, ranging from real-time collaboration tools to complex multi-tenant backend infrastructures.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            onOpen={setSelectedProject}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 bg-[#6B4F4F]/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Professional <span className="text-gradient">Journey</span></h2>
          <p className="text-muted-foreground max-w-2xl text-lg">
            My career path as a developer, moving from frontend focus to leading backend architectures.
          </p>
        </div>

        <div className="space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.company + exp.role}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-8 p-8 glass rounded-3xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-1 h-full bg-accent scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-500" />

              <div>
                <div className="flex items-center gap-2 text-accent mb-2">
                  <Calendar size={16} />
                  <span className="text-sm font-bold uppercase tracking-widest">{exp.date}</span>
                </div>
                <h3 className="text-2xl font-bold">{exp.company}</h3>
                <div className="flex items-center gap-2 text-muted-foreground mt-2">
                  <MapPin size={14} />
                  <span className="text-xs">{exp.location}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xl font-bold text-accent mb-4 flex items-center gap-2">
                  <Briefcase size={20} /> {exp.role}
                </h4>
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-muted-foreground flex gap-3 leading-relaxed">
                      <span className="text-accent mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Technical <span className="text-gradient">Arsenal</span></h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          The tools and technologies I use to bring complex ideas to life.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SKILLS.map((skill, index) => (
          <motion.div
            key={skill.category}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="glass p-10 rounded-3xl glass-hover"
          >
            <div className="mb-8 flex justify-center">
              {skill.category === 'Languages' && <Terminal size={48} className="text-[#6B4F4F]" />}
              {skill.category === 'Technologies' && <Cpu size={48} className="text-[#A98467]" />}
              {skill.category === 'Tools' && <Globe size={48} className="text-[#D6CCC2]" />}
            </div>
            <h3 className="text-2xl font-bold mb-8 text-center">{skill.category}</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {skill.items.map((item) => (
                <span key={item} className="px-4 py-2 rounded-xl bg-[#6B4F4F]/5 border border-[#6B4F4F]/10 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-all cursor-default text-[#6B4F4F]">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">Let's <span className="text-gradient">Connect</span></h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              Have a project in mind or just want to chat about backend architecture? I'm always open to new opportunities and collaborations.
            </p>

            <div className="space-y-8">
              <motion.a
                whileHover={{ x: 10 }}
                href="mailto:azmathsoheb@gmail.com"
                className="flex items-center gap-6 group"
              >
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                  <Mail size={28} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest">Email Me</p>
                  <p className="text-xl font-bold">azmathsoheb@gmail.com</p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ x: 10 }}
                href="https://www.linkedin.com/in/azmath-ali12/"
                target="_blank"
                className="flex items-center gap-6 group"
              >
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                  <Linkedin size={28} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest">LinkedIn</p>
                  <p className="text-xl font-bold">Mohammad Azmath Ali</p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ x: 10 }}
                href="https://github.com/Azmath-123"
                target="_blank"
                className="flex items-center gap-6 group"
              >
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                  <Github size={28} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest">GitHub</p>
                  <p className="text-xl font-bold">Azmath-123</p>
                </div>
              </motion.a>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-10 rounded-[40px] space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-2">Name</label>
                <input type="text" className="w-full bg-white/60 backdrop-blur-md border border-[#6B4F4F]/20 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-foreground placeholder:text-[#6B4F4F]/50 shadow-sm" placeholder="Name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-2">Email</label>
                <input type="email" className="w-full bg-white/60 backdrop-blur-md border border-[#6B4F4F]/20 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-foreground placeholder:text-[#6B4F4F]/50 shadow-sm" placeholder="Email" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-2">Subject</label>
              <input type="text" className="w-full bg-white/60 backdrop-blur-md border border-[#6B4F4F]/20 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-foreground placeholder:text-[#6B4F4F]/50 shadow-sm" placeholder="Subject" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-2">Message</label>
              <textarea rows={5} className="w-full bg-white/60 backdrop-blur-md border border-[#6B4F4F]/20 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors resize-none text-foreground placeholder:text-[#6B4F4F]/50 shadow-sm" placeholder="Message"></textarea>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-5 bg-accent text-accent-foreground rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-accent/20"
            >
              Send Message <Send size={20} />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-[#6B4F4F]/10">
      <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center gap-8">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Mohammad Azmath Ali. Built with React, Tailwind & Motion.
        </p>
        <div className="flex gap-6">
          <motion.a whileHover={{ y: -3, color: '#3b82f6' }} href="#" className="text-muted-foreground transition-colors"><Github size={20} /></motion.a>
          <motion.a whileHover={{ y: -3, color: '#3b82f6' }} href="#" className="text-muted-foreground transition-colors"><Linkedin size={20} /></motion.a>
          <motion.a whileHover={{ y: -3, color: '#3b82f6' }} href="#" className="text-muted-foreground transition-colors"><Mail size={20} /></motion.a>
        </div>
      </div>
    </footer>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, .cursor-pointer')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-accent pointer-events-none z-[9999] hidden md:block"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        scale: isHovering ? 2 : 1,
        backgroundColor: isHovering ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
      }}
      transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.5 }}
    />
  );
};

const BackgroundElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: Math.random() * 0.3
          }}
          animate={{
            y: [null, Math.random() * -100, Math.random() * 100],
            rotate: [0, 360],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute text-accent/20"
        >
          {i % 3 === 0 ? <Code2 size={Math.random() * 40 + 20} /> :
            i % 3 === 1 ? <Database size={Math.random() * 40 + 20} /> :
              <Terminal size={Math.random() * 40 + 20} />}
        </motion.div>
      ))}
    </div>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-background text-foreground selection:bg-accent selection:text-accent-foreground cursor-none">
      <CustomCursor />
      <BackgroundElements />

      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
