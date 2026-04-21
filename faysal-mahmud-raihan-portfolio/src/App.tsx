import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  BookOpen, 
  Briefcase, 
  Mail, 
  Linkedin, 
  MapPin, 
  ChevronRight, 
  Cpu, 
  PenTool, 
  Layers, 
  TrendingUp,
  FileText,
  MessageCircle,
  Facebook,
  GraduationCap,
  Menu,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const gpaData = [
  { semester: '1st Sem', gpa: 3.47 },
  { semester: '2nd Sem', gpa: 3.52 },
  { semester: '3rd Sem', gpa: 3.57 },
];

const skills = [
  { name: 'SolidWorks', category: '3D Modeling & Assemblies', icon: <Layers className="w-5 h-5" /> },
  { name: 'AutoCAD', category: '2D Technical Drafting', icon: <PenTool className="w-5 h-5" /> },
  { name: 'MS Office', category: 'Documentation & Analysis', icon: <FileText className="w-5 h-5" /> },
  { name: 'Technical Drawing', category: 'Engineering Standards', icon: <BookOpen className="w-5 h-5" /> },
];

const projects = [
  {
    title: '3D Spur Gear',
    category: 'CAD Design',
    description: 'A high-precision 3D model of a spur gear designed for mechanical power transmission, featuring accurate tooth geometry and assembly-ready dimensions.',
    image: 'https://lh3.googleusercontent.com/d/1VRI-0B27k3Qlod2vZgYyeEet67qEWf-3'
  },
  {
    title: 'L-Bracket Technical Layout',
    category: '2D Drafting',
    description: 'A standardized 2D engineering drawing of an L-bracket component, featuring accurate linear dimensions and geometric layout for manufacturing.',
    image: 'https://lh3.googleusercontent.com/d/1nWgaO3kbiTbgKKCrOONi_fvMUgOLUJip'
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Profile', href: '#profile' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Results', href: '#results' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen technical-grid">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-winter-offwhite/80 backdrop-blur-md border-b border-winter-navy/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-mono font-bold tracking-tighter text-lg">FMR.DESIGN</span>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-winter-blue transition-colors">
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-winter-navy"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-16 left-0 w-full bg-winter-offwhite border-b border-winter-navy/5 shadow-xl p-6 space-y-4 flex flex-col items-center text-center"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-bold uppercase tracking-widest hover:text-winter-blue transition-colors w-full py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-12 md:pt-24 pb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="text-center md:text-left">
            <p className="text-winter-blue font-mono font-bold tracking-widest mb-2">Assalamualaikum, Hello!</p>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-winter-blue/10 text-winter-blue text-xs font-bold uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-winter-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-winter-blue"></span>
              </span>
              <span>Available for Part-Time Roles</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-6">
              Faysal Mahmud <br />
              <span className="text-winter-blue">Raihan</span>
            </h1>
            <p className="text-lg md:text-xl text-winter-navy/70 max-w-md mx-auto md:mx-0 mb-8 leading-relaxed">
              Diploma Mechanical Engineering Student & CAD Enthusiast based in Chattogram, Bangladesh.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a 
                href="#contact" 
                className="px-8 py-4 bg-winter-navy text-white rounded-lg font-bold hover:bg-winter-navy/90 transition-all flex items-center space-x-2"
              >
                <span>Hire Me</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <div className="flex items-center space-x-2 text-winter-navy/60 font-medium px-4">
                <MapPin className="w-4 h-4" />
                <span>Chattogram, Bangladesh</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-winter-navy rounded-2xl overflow-hidden relative group">
              <img 
                src="https://lh3.googleusercontent.com/d/1NKaEmUMPEPQx3zyJ16o9dPQZsbl_EpJV" 
                alt="Faysal Mahmud Raihan" 
                className="object-cover w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-winter-navy to-transparent opacity-60"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-xs font-mono uppercase tracking-widest opacity-70">Current Standing</p>
                <a 
                  href="https://chattogram.polytech.gov.bd/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xl font-bold hover:text-winter-blue transition-colors"
                >
                  5th Semester | CPI
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
      
      {/* Profile Section */}
      <section id="profile" className="py-24 bg-winter-offwhite">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl flex-shrink-0 relative group">
              <img 
                src="https://lh3.googleusercontent.com/d/1qkkqKDatvxxH0b8iGE2dBDDMyoBSkFcd" 
                alt="Faysal Mahmud Raihan" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-winter-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-winter-blue mb-4">01. Identity</h2>
              <h3 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">Faysal Mahmud Raihan</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-winter-navy/40 mb-1">Nationality</p>
                    <p className="text-lg font-bold text-winter-navy">Bangladeshi</p>
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-winter-navy/40 mb-1">Religion</p>
                    <p className="text-lg font-bold text-winter-navy">Islam</p>
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-winter-navy/40 mb-1">Permanent Address</p>
                    <p className="text-lg font-bold text-winter-navy leading-tight">
                      Bagantila village, Ramgarh sub district, Khagrachori
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-winter-navy/40 mb-1">Hobbies</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {['Tech Enthusiast', 'Travelling', 'Cricket'].map((hobby) => (
                        <span key={hobby} className="px-3 py-1 bg-winter-blue/10 text-winter-blue text-sm font-bold rounded-full">
                          {hobby}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="about" className="bg-winter-white py-24 border-y border-winter-navy/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-1">
              <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-winter-blue mb-4">02. Background</h2>
              <h3 className="text-3xl font-bold tracking-tight">Humble, Hardworking, Dedicated.</h3>
            </div>
            <div className="md:col-span-2 space-y-6 text-lg text-winter-navy/80 leading-relaxed">
              <p>
                Currently pursuing my Diploma in Mechanical Engineering at <a href="https://chattogram.polytech.gov.bd/" target="_blank" rel="noopener noreferrer" className="font-bold text-winter-blue hover:underline">Chattogram Polytechnic Institute</a>, 
                I am in my 5th semester with a deep focus on design and computer-aided drafting. 
                My journey began in the serene hills of <strong>Khagrachhari</strong>, which instilled in me a sense of 
                resilience and a strong work ethic.
              </p>
              <p>
                I specialize in transforming complex engineering concepts into precise 2D technical drawings and 3D models. 
                My goal is to secure a full-time engineering role where I can contribute my technical skills and 
                continue growing as a professional designer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-winter-blue mb-4">03. Expertise</h2>
              <h3 className="text-4xl font-bold tracking-tight">Core Competencies</h3>
            </div>
            <p className="text-winter-navy/60 font-mono text-sm">DESIGN // DRAFTING // ENGINEERING</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 bg-winter-white border border-winter-navy/5 rounded-2xl shadow-sm"
              >
                <div className="w-12 h-12 bg-winter-blue/10 rounded-xl flex items-center justify-center text-winter-blue mb-6">
                  {skill.icon}
                </div>
                <h4 className="text-xl font-bold mb-2">{skill.name}</h4>
                <p className="text-sm text-winter-navy/60">{skill.category}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Results Section */}
      <section id="results" className="bg-winter-navy text-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-winter-light-blue mb-4">04. Performance</h2>
              <h3 className="text-4xl font-bold tracking-tight mb-6">Continuous Growth</h3>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                My academic journey reflects my dedication to improvement. Each semester, I have consistently 
                raised my GPA, demonstrating my ability to learn, adapt, and excel in challenging environments.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {gpaData.map((item, idx) => (
                  <div key={idx} className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-white/50 mb-1">{item.semester}</p>
                    <p className="text-2xl font-bold">{item.gpa}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="h-[300px] w-full bg-white/5 rounded-2xl p-6 border border-white/10">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={gpaData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis 
                    dataKey="semester" 
                    stroke="#ffffff50" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <YAxis 
                    domain={[3.4, 3.6]} 
                    stroke="#ffffff50" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0F172A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#60A5FA' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="gpa" 
                    stroke="#60A5FA" 
                    strokeWidth={3} 
                    dot={{ fill: '#60A5FA', r: 6 }} 
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 flex items-center justify-center space-x-2 text-winter-light-blue text-sm font-bold">
                <TrendingUp className="w-4 h-4" />
                <span>Upward GPA Trend</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-winter-blue mb-4">05. Portfolio</h2>
            <h3 className="text-4xl font-bold tracking-tight">Selected Projects</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.length > 0 ? (
              projects.map((project, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="aspect-video rounded-2xl overflow-hidden mb-6 border border-winter-navy/5">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="skill-tag">{project.category}</span>
                  </div>
                  <h4 className="text-2xl font-bold mb-3 group-hover:text-winter-blue transition-colors">{project.title}</h4>
                  <p className="text-winter-navy/60 leading-relaxed">{project.description}</p>
                </div>
              ))
            ) : (
              <div className="col-span-2 py-20 border-2 border-dashed border-winter-navy/10 rounded-3xl flex flex-col items-center justify-center text-winter-navy/40">
                <Briefcase className="w-12 h-12 mb-4 opacity-20" />
                <p className="text-lg font-medium">Projects coming soon</p>
                <p className="text-sm">New CAD designs and technical drawings are being prepared.</p>
              </div>
            )}
          </div>
          <div className="mt-16 p-8 bg-winter-blue/5 rounded-3xl border border-winter-blue/10 text-center">
            <p className="text-winter-navy/70 italic">
              "My life in Khagrachori has taught me that precision and patience are the foundation of any great design."
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="bg-winter-white pt-24 pb-12 border-t border-winter-navy/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 mb-24">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8 leading-tight">Preparing for the <br /><span className="text-winter-blue">Industry.</span></h2>
              <p className="text-xl text-winter-navy/60 mb-8">
                I am actively seeking part-time opportunities in mechanical sector. Let's build something precise together.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 text-lg font-medium">
                  <div className="w-10 h-10 rounded-full bg-winter-navy/5 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-winter-blue" />
                  </div>
                  <span>Chattogram, Bangladesh</span>
                </div>
                <div className="flex items-center space-x-4 text-lg font-medium">
                  <div className="w-10 h-10 rounded-full bg-winter-navy/5 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-winter-blue" />
                  </div>
                  <a 
                    href="mailto:faysalmahmud128500@gmail.com" 
                    className="hover:text-winter-blue transition-colors"
                  >
                    faysalmahmud128500@gmail.com
                  </a>
                </div>
                <div className="flex items-center space-x-4 text-lg font-medium">
                  <div className="w-10 h-10 rounded-full bg-winter-navy/5 flex items-center justify-center">
                    <Linkedin className="w-5 h-5 text-winter-blue" />
                  </div>
                  <a 
                    href="https://www.linkedin.com/in/faysal-mahmud-raihan-5096773b1" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-winter-blue transition-colors"
                  >
                    Faysal Mahmud
                  </a>
                </div>
                <div className="flex items-center space-x-4 text-lg font-medium">
                  <div className="w-10 h-10 rounded-full bg-winter-navy/5 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-winter-blue" />
                  </div>
                  <a 
                    href="https://wa.me/8801991979039" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-winter-blue transition-colors"
                  >
                    +8801991979039
                  </a>
                </div>
                <div className="flex items-center space-x-4 text-lg font-medium">
                  <div className="w-10 h-10 rounded-full bg-winter-navy/5 flex items-center justify-center">
                    <Facebook className="w-5 h-5 text-winter-blue" />
                  </div>
                  <a 
                    href="https://www.facebook.com/raihan.f.177452" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-winter-blue transition-colors"
                  >
                    Raihan f
                  </a>
                </div>
              </div>
            </div>
            <div className="bg-winter-navy rounded-3xl p-12 text-white flex flex-col justify-between relative overflow-hidden group">
              {/* Decorative background element */}
              <div className="absolute -right-12 -bottom-12 opacity-5 group-hover:opacity-10 transition-opacity duration-700">
                <Settings className="w-64 h-64 rotate-12" />
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
                <p className="text-white/60 mb-8">Feel free to reach out for collaborations or job opportunities.</p>
                
                <div className="space-y-4 mb-12">
                  <div className="flex items-center space-x-3 text-sm text-white/40 font-mono uppercase tracking-wider">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Open for new projects</span>
                  </div>
                  <div className="h-px w-12 bg-white/10" />
                </div>
              </div>
              
              <a 
                href="mailto:faysalmahmud128500@gmail.com" 
                className="relative z-10 w-full py-4 bg-winter-blue text-white rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-winter-blue/90 transition-all shadow-lg shadow-winter-blue/20 group/btn"
              >
                <Mail className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                <span>Send an Email</span>
              </a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-winter-navy/5 text-sm text-winter-navy/40 font-mono">
            <p>© 2024 Faysal Mahmud Raihan. All rights reserved.</p>
            <p>DESIGNED FOR PRECISION</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
