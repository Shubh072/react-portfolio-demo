import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Phone, Award, Code, Briefcase, GraduationCap, Shield, ExternalLink, Eye, CheckCircle } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1500);
    
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'certifications', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showNotification = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  const experiences = [
    {
      title: "Cybersecurity Intern",
      company: "EduSkills | AICTE | Palo Alto Networks",
      period: "Apr 2025 – Jun 2025",
      description: "Completed comprehensive training in network security, firewalls, threat detection, incident response, and SOC tools. Engaged in practical labs and real-time simulations using Palo Alto NGFW technologies.",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      title: "Data Science Master Intern",
      company: "EduSkills | AICTE | Altair",
      period: "Oct 2024 – Dec 2024",
      description: "Completed a 10-week virtual internship focused on data science fundamentals, tools, and applications. Gained hands-on experience in data preprocessing, statistical analysis, and machine learning.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Cybersecurity – IAM Developer Virtual Job Simulation",
      company: "Tata Consultancy Services (TCS)",
      period: "2024",
      description: "Assisted in developing Identity and Access Management (IAM) solutions. Gained practical experience in access control, authentication, and authorization mechanisms.",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      title: "Event Lead",
      company: "IEEE Student Chapter Innovare",
      period: "2023 - 2024",
      description: "Led a team of 40+ students as Head of Cultural and Japanese Committees. Organized technical workshops, cultural programs, and cross-cultural initiatives.",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const projects = [
    {
      title: "Cybersecurity Dashboard",
      description: "A comprehensive security monitoring system featuring real-time threat detection, vulnerability assessment, and incident response capabilities using Python and MySQL.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      title: "Network Security Scanner",
      description: "A Python-based network security scanner that identifies vulnerabilities, open ports, and potential security threats in network infrastructure with detailed reporting.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "Data Analytics Platform",
      description: "A comprehensive data analysis tool built with Python and Excel integration, featuring advanced analytics, visualization, and business intelligence reporting capabilities.",
      image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=250&fit=crop",
      gradient: "from-emerald-500 to-teal-600"
    },
    {
      title: "Linux Administration Suite",
      description: "A collection of shell scripts and tools for Linux system administration, including automated backup solutions, system monitoring, and security hardening scripts.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=250&fit=crop",
      gradient: "from-orange-500 to-red-600"
    }
  ];

  const skills = {
    "Programming Languages": ["Python", "Java", "C++", "C", "SQL"],
    "Web Development": ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    "Tools & Software": ["Linux", "Git", "VS Code", "MySQL", "Docker"]
  };

  const certifications = [
    {
      title: "Agile With Atlassian Jira",
      issuer: "Atlassian University",
      date: "Sept 2025",
      description: "Comprehensive course on Agile project management using Jira, covering Scrum and Kanban frameworks, backlog creation, sprint planning, and team collaboration.",
      skills: ["Agile Methodology", "Jira", "Scrum", "Project Management"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=200&fit=crop",
      gradient: "from-blue-500 to-purple-600",
      verified: true
    },
    {
      title: "Cybersecurity Fundamentals",
      issuer: "Palo Alto Networks",
      date: "June 2025",
      description: "Advanced training in network security, firewalls, threat detection, and incident response using Palo Alto NGFW technologies.",
      skills: ["Network Security", "Firewall Management", "Threat Detection", "SOC"],
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop",
      gradient: "from-cyan-500 to-blue-600",
      verified: false
    },
    {
      title: "Data Science Essentials",
      issuer: "Altair",
      date: "Dec 2024",
      description: "Comprehensive training in data science fundamentals, machine learning, statistical analysis, and data visualization techniques.",
      skills: ["Machine Learning", "Data Analysis", "Python", "Statistics"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop",
      gradient: "from-purple-500 to-pink-600",
      verified: false
    }
  ];

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gray-900 flex items-center justify-center z-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">Loading Portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-lg border-b border-gray-800 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Shubham Gayakwad
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              {['About', 'Experience', 'Projects', 'Skills', 'Education', 'Certifications', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === item.toLowerCase()
                      ? 'text-cyan-400'
                      : 'text-gray-300 hover:text-cyan-400'
                  }`}
                >
                  &gt; {item}
                </button>
              ))}
              <a
                href="cv.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                Resume
              </a>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-gray-900 border-t border-gray-800">
            <div className="px-4 py-4 space-y-3">
              {['About', 'Experience', 'Projects', 'Skills', 'Education', 'Certifications', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left text-gray-300 hover:text-cyan-400 py-2"
                >
                  &gt; {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center pt-16 px-4">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-lg text-gray-400">Hello, I'm</h1>
              <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Shubham Gayakwad
              </h2>
              <p className="text-xl text-gray-300 italic leading-relaxed">
                "I'm a cybersecurity enthusiast and B.Tech student specializing in Cybersecurity and Programming. 
                Skilled in Python, Java, C++, and Linux administration, I build solutions that address real-world 
                security challenges."
              </p>
              <a
                href="cv.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transform hover:-translate-y-1 transition-all"
              >
                Check Out My Resume →
              </a>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-2xl opacity-30"></div>
                <img
                  src="dev.png"
                  alt="Shubham Gayakwad"
                  className="relative w-80 h-96 object-cover rounded-2xl border-2 border-gray-700 shadow-2xl hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-gray-800/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              My name is Shubham Gayakwad, and I am currently pursuing a B.Tech in Computer Science with a 
              specialization in Cybersecurity. I have developed a strong academic foundation through in-depth
              coursework in Computer Networking, Data Structures & Algorithms, Internet of Things (IoT), and
              Advanced Programming.
            </p>
            <p>
              I've developed a strong foundation in software engineering through various projects and 
              hands-on experience. My technical expertise spans Python, Java, C++, MySQL, Linux, and Excel. 
              Beyond technical skills, I value collaboration and communication, enabling me to lead and 
              work effectively in team settings.
            </p>
            <p>
              I have actively contributed to the IEEE Student Chapter Innovare at Pimpri Chinchwad University, Pune,
              serving as the Workshop Member while also taking on leadership roles as the Head of the Cultural 
              Committee and Head of the Japanese Committee.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="group bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 hover:border-cyan-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className={`h-1 w-full bg-gradient-to-r ${exp.gradient} rounded-full mb-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
                <h3 className="text-xl font-semibold mb-2">{exp.title}</h3>
                <h4 className="text-cyan-400 font-medium mb-2">{exp.company}</h4>
                <p className="text-sm text-gray-400 mb-4">{exp.period}</p>
                <p className="text-gray-300 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-cyan-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className="relative h-48 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`}></div>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                  <button className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-semibold group">
                    View on GitHub
                    <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            My Technical Skills
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items], index) => (
              <div
                key={index}
                className="group bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 hover:border-cyan-500 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-1 w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-full mb-6 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                <h3 className="text-xl font-semibold mb-4 text-center">{category}</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {items.map((skill, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-cyan-500/50 hover:-translate-y-1 transition-all cursor-pointer"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 bg-gray-800/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Education
          </h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-cyan-500 to-blue-600">
                  <th className="px-6 py-4 text-left font-semibold">Examination</th>
                  <th className="px-6 py-4 text-left font-semibold">Percentage</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-700 hover:bg-gray-700/50 transition-colors">
                  <td className="px-6 py-4">10th Standard</td>
                  <td className="px-6 py-4">87%</td>
                </tr>
                <tr className="border-t border-gray-700 hover:bg-gray-700/50 transition-colors">
                  <td className="px-6 py-4">12th Standard</td>
                  <td className="px-6 py-4">64%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            My Certifications
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-cyan-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className="relative h-40 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${cert.gradient} opacity-20`}></div>
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Award size={48} className="text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">{cert.title}</h3>
                  <p className="text-cyan-400 text-sm font-medium mb-1">{cert.issuer}</p>
                  <p className="text-gray-400 text-xs mb-3 italic">{cert.date}</p>
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">{cert.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cert.skills.map((skill, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1 bg-gradient-to-r ${cert.gradient} rounded-full text-xs font-semibold`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {cert.verified && (
                      <a
                        href="certificates/agile-atlassian-jira.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                      >
                        <CheckCircle size={16} />
                        Verify
                      </a>
                    )}
                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border-2 border-cyan-500 rounded-lg text-sm font-semibold hover:bg-cyan-500 transition-all"
                    >
                      <Eye size={16} />
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Let's Connect</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                I'm always interested in discussing cybersecurity projects, collaboration opportunities, 
                or just having a conversation about technology and security.
              </p>
              <div className="space-y-4">
                <a href="mailto:shubhgayakwad@myyahoo.com" className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors">
                  <Mail size={20} />
                  shubhgayakwad@myyahoo.com
                </a>
                <a href="https://www.linkedin.com/in/shubh-gayakwad2" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors">
                  <Linkedin size={20} />
                  LinkedIn Profile
                </a>
                <a href="https://github.com/shubh07" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors">
                  <Github size={20} />
                  GitHub Profile
                </a>
                <a href="tel:+918780841063" className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors">
                  <Phone size={20} />
                  +91 8780841063
                </a>
              </div>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700">
              <form onSubmit={(e) => { e.preventDefault(); showNotification('Message sent successfully!'); e.target.reset(); }}>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all"
                  />
                  <textarea
                    placeholder="Your Message"
                    rows="5"
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none"
                  ></textarea>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:shadow-xl hover:shadow-cyan-500/50 transform hover:-translate-y-1 transition-all"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400">© 2024 Shubham Gayakwad. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="https://github.com/shubh07" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/shubh-gayakwad2" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </footer>

      {/* Certificate Modal */}
      {selectedCert && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setSelectedCert(null)}>
          <div className="bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 border border-cyan-500/50" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold">{selectedCert.title}</h3>
              <button onClick={() => setSelectedCert(null)} className="text-gray-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            <img
              src={selectedCert.image}
              alt={selectedCert.title}
              className="w-full h-48 object-cover rounded-lg mb-6"
            />
            <div className="space-y-4">
              <div>
                <p className="text-cyan-400 font-semibold">{selectedCert.issuer}</p>
                <p className="text-gray-400 text-sm">{selectedCert.date}</p>
              </div>
              <p className="text-gray-300 leading-relaxed">{selectedCert.description}</p>
              <div>
                <h4 className="text-lg font-semibold mb-3">Skills Acquired:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.skills.map((skill, i) => (
                    <span
                      key={i}
                      className={`px-4 py-2 bg-gradient-to-r ${selectedCert.gradient} rounded-full text-sm font-semibold`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 bg-gray-800 border-2 border-cyan-500 rounded-lg p-4 shadow-xl shadow-cyan-500/50 z-50 animate-slide-in">
          <div className="flex items-center gap-3">
            <CheckCircle size={20} className="text-cyan-400" />
            <span className="text-white font-medium">{toastMessage}</span>
            <button onClick={() => setShowToast(false)} className="text-gray-400 hover:text-white ml-4">
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;