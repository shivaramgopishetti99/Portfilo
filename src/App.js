import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from './context/ThemeContext';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Code,
  Brain,
  Award,
  GraduationCap,
  User,
  Heart,
  Activity,
  Briefcase,
  Star,
  Zap,
  Cpu,
  Server,
  Database,
  Feather
} from 'lucide-react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProjectCard from './components/projects/ProjectCard';
import ContactForm from './components/contact/ContactForm';
import WhatsAppImg from './assets/WhatsApp_Image_2025-08-08_at_18.38.50_c56f2913.jpg';

const INITIAL_FORM = { name: '', email: '', message: '' };

const projects = [
  {
    title: 'Pharmaceutical GUI',
    description: 'Developed a Java-based desktop application to suggest medicines based on user-input symptoms, featuring an intuitive Swing interface.',
    features: [
      'Symptom-to-disease and medicine-matching logic.',
      'Intuitive and interactive interface using Java Swing.',
      'Showcased skills in core Java and problem-solving.'
    ],
    tech: ['Java', 'Swing', 'Data Structures'],
    icon: Code,
    github: 'https://github.com/shivaramgopishetti99/-PharmaceuticalGUI'
  },
  {
    title: 'Care Fusion AI',
    description: 'A comprehensive healthcare platform with a blood donor portal, AI health assistant, and mental wellness module.',
    features: [
      'Map-based donor location tracking.',
      'AI-powered health assistant for disease predictions.',
      'Integrated mental-wellness module with stress-relief content.'
    ],
    tech: ['React', 'AI/ML', 'Maps API', 'Healthcare'],
    icon: Brain,
    github: 'https://github.com/shivaramgopishetti99/Care-Fusion-AI',
  },
  {
    title: 'Multi Disease Prediction',
    description: 'Developed a machine learning-based full-stack web app using React.js, Node.js, Python (Flask), and Firebase to predict heart disease, diabetes, and COVID-19 risks in real time using Logistic Regression and Random Forest, based on user health and lifestyle data, with personalized health tips for early intervention.',
    features: [
      'Multi-Disease Prediction.',
      'Predicts user risk levels for Heart Disease, Diabetes, and COVID-19 using tailored ML models.',
      'Machine Learning Algorithms.',
      'Logistic Regression: Used for interpretable, probability-based predictions.',
      'Random Forest: Used for higher accuracy and robustness in detecting complex patterns.',
      'User-Friendly Interface.',
      'Built with React.js to provide a clean, intuitive, and responsive user experience.',
      'Personalized Health Recommendations.',
      'After each prediction, users receive relevant health tips based on their risk profile.',
      'Secure Data Handling.',
      'Utilizes Firebase for real-time database storage, user authentication, and data security.',
      'Real-Time Assessment.',
      'Instant risk prediction based on input data, with dynamic feedback.'
    ],
    tech: ['React.js','Node.js','Python','Flask','Firebase'],
    icon: Heart,
    github: 'https://github.com/shivaramgopishetti99/multi-disease-prediction',
  },
];

const Section = ({ id, children, className }) => (
  <section id={id} className={`min-h-screen w-full flex flex-col justify-center py-20 md:py-28 px-6 md:px-12 lg:px-24 ${className || ''}`}>
    <div className="container mx-auto max-w-4xl animate-fade-in-up">
      {children}
    </div>
  </section>
);

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const taglines = [
    'Aspiring Software Engineer',
    'Web Developer',
    'AI Enthusiast'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % taglines.length);
        setIsFading(false);
      }, 500); // Corresponds to the fade-out duration
    }, 3000);

    return () => clearInterval(interval);
  }, [taglines.length]);

  return (
    <section id="home" className="h-screen w-full flex flex-col items-center justify-center text-center px-4">
      <div className="animate-fade-in-up">
        <div className="flex flex-col items-center md:flex-row md:justify-center md:items-center gap-6 mb-8">
          <img
            src={WhatsAppImg}
            alt="Shivaram Gopishetti"
            className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-4 border-teal-400 shadow-lg reveal-right"
          />
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight reveal-left" style={{transitionDelay:'80ms'}}>
            Shivaram Gopishetti
          </h1>
        </div>
        <p className={`text-xl md:text-2xl text-teal-300 font-medium max-w-2xl mx-auto transition-opacity duration-500 reveal-up ${isFading ? 'opacity-0' : 'opacity-100'}`} style={{transitionDelay:'140ms'}}>
          {taglines[currentIndex]}
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 text-slate-400 reveal-up" style={{transitionDelay:'200ms'}}>
          <div className="flex justify-center items-center gap-4">
            <div className="flex items-center gap-2">
              <Mail size={18} />
              <span>shivaramgopishetti8@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={18} />
              <span>+91 8688894499</span>
            </div>
          </div>
          <div className="flex justify-center items-center gap-6 mt-4">
            <a href="https://github.com/shivaramgopishetti99" target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/shivaram-gopishetti-3607672a4/" target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => (
  
  <Section id="about">
    <h2 className="section-title reveal-up"><User className="inline-block mr-3" />About Me</h2>
    <p className="text-lg text-slate-400 leading-relaxed reveal-up" style={{transitionDelay:'80ms'}}>
      I’m a passionate and dedicated individual with a strong interest in the tech sector. I thrive on building user-friendly, efficient, and scalable applications. My journey in technology is driven by a constant desire to learn and adapt, and I am always exploring new tools and frameworks to enhance my skills and create impactful digital experiences.
    </p>
    <a
      href="https://drive.google.com/file/d/1Qm7zCzvtdMrd8sHK0Bu50pKEvpF34Zr3/view?usp=drivesdk"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded shadow transition-colors duration-200"
    >
      Resume
    </a>
  </Section>
);

const Education = () => (
    <Section id="education">
      <h2 className="section-title reveal-up"><GraduationCap className="inline-block mr-3" />Education</h2>
      <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-slate-800 before:transform before:translate-x-[-2px]">
        {[
          {
            degree: 'Bachelor of Technology, CSE',
            institution: 'Nalla Narashima Reddy Group of Institution',
            years: '2022 - 2026',
          },
          {
            degree: 'Higher Secondary (HSC)',
            institution: 'Narayana Junior College',
            years: '2020 - 2022',
          },
          {
            degree: 'Secondary School (SSLC)',
            institution: 'Deapul High School',
            years: '2020',
          },
        ].map((edu, index) => (
          <div key={edu.institution} className="relative pl-10 reveal-up" style={{transitionDelay: `${index*100}ms`}}>
            <div className="absolute left-0 top-1.5 flex items-center justify-center w-5 h-5 bg-teal-500 rounded-full ring-8 ring-slate-900">
                <GraduationCap className="text-white" size={12}/>
            </div>
            <h3 className="text-xl font-semibold text-slate-100">{edu.degree}</h3>
            <p className="text-teal-300 my-1">{edu.institution}</p>
            <p className="text-sm text-slate-500">{edu.years}</p>
          </div>
        ))}
      </div>
    </Section>
);

const Projects = () => (
  <Section id="projects">
    <h2 className="section-title reveal-up"><Briefcase className="inline-block mr-3" />Projects</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {projects.map((project, index) => (
        <div key={index} className="reveal-up" style={{transitionDelay: `${index*120}ms`}}>
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  </Section>
);

const Skills = () => {
    const skills = {
        "Languages": [
            { icon: Code, name: 'Java' },
            { icon: Code, name: 'Python' },
            { icon: Code, name: 'JavaScript' },
            { icon: Code, name: 'HTML/CSS' },
            { icon: Code, name: 'R' },
        ],
        "Frameworks & Libraries": [
            { icon: Zap, name: 'React' },
            { icon: Server, name: 'Node.js' },
        ],
        "Databases": [
            { icon: Database, name: 'MongoDB' },
            { icon: Database, name: 'MySQL' },
        ],
        "Developer Tools": [
            { icon: Brain, name: 'Machine Learning' },
            { icon: Github, name: 'Git & GitHub' },
        ],
    };
    return (
        <Section id="skills">
          <h2 className="section-title reveal-up"><Zap className="inline-block mr-3" />Skills</h2>
          <div className="space-y-8">
            {Object.entries(skills).map(([category, skillList]) => (
                <div key={category} className="reveal-up" style={{transitionDelay:'80ms'}}>
                    <h3 className="text-xl font-bold text-teal-300 mb-4">{category}</h3>
                    <div className="flex flex-wrap gap-3">
                        {skillList.map((skill, idx) => (
                            <div key={skill.name} className="skill-card reveal-up" style={{transitionDelay: `${idx*60}ms`}}>
                                <skill.icon className="inline-block mr-2 text-teal-400" size={16}/>
                                {skill.name}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
          </div>
        </Section>
    );
};

const Achievements = () => {
  const achievements = [
      {
        title: 'SWECHA AI Days Hackathon – Tech Mahindra',
        description: 'Selected to participate in a prestigious hackathon focusing on AI-driven solutions and innovation.',
        icon: Star,
        certificateUrl: 'https://drive.google.com/file/d/1itpgRRJwes_nDrvfN6CIa0eQiNG5W3dC/view?usp=drivesdk' // Replace with actual Google Drive link
      },
      {
        title: 'HackAttack-25 – Shreyas Institutions',
        description: 'Received certification for building innovative solutions during a competitive engineering hackathon.',
        icon: Award,
        certificateUrl: 'https://drive.google.com/file/d/17PtSEgbDf7GbRLmqUXumTnp_vu3t34ig/view?usp=drivesdk' // Replace with actual Google Drive link
      },
      {
        title: 'Oasis Infobyte – Web Development Intern',
        description: 'Completed a certified internship developing responsive websites with HTML, CSS, and JavaScript.',
        icon: Briefcase,
        certificateUrl: 'https://drive.google.com/file/d/1qceAOxuq_lulgERt4Pk65j2dUn1Rm64y/view?usp=drivesdk' // Replace with actual Google Drive link
      },
      {
        title: 'Cybersecurity Virtual Intern – EduSkills & AICTE (Palo Alto Networks)',
        description: '8-week training in cybersecurity, network & cloud security, and SOC operations (PCCET-aligned).',
        icon: Activity,
        certificateUrl: 'https://drive.google.com/file/d/1rYAcUCdVG8sdaKYDQu4UiJv39CWj37UU/view?usp=drivesdk' // Replace with actual Google Drive link
      }
    ];
  return (
    <Section id="achievements">
      <h2 className="section-title reveal-up"><Award className="inline-block mr-3" />Achievements</h2>
      <div className="space-y-6">
        {achievements.map((item, index) => (
          <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors reveal-up" style={{transitionDelay: `${index*120}ms`}}>
            <div className="text-teal-400 mt-1"><item.icon size={20}/></div>
            <div className="flex-1">
                <h3 className="font-bold text-slate-100">{item.title}</h3>
                <p className="text-slate-400 text-sm mb-2">{item.description}</p>
                {item.certificateUrl && (
                  <a 
                    href={item.certificateUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full bg-teal-900/50 text-teal-300 hover:bg-teal-800/50 transition-colors border border-teal-800/50"
                  >
                    <svg className="w-3 h-3 mr-1.5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z"></path>
                      <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z"></path>
                    </svg>
                    View Certificate
                  </a>
                )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

const Contact = ({ contactForm, handleInputChange, handleContactSubmit, isSubmitting, submitStatus }) => (
    <Section id="contact">
      <h2 className="section-title reveal-up"><Mail className="inline-block mr-3" />Contact Me</h2>
      <p className="text-center text-slate-400 mb-8 max-w-2xl mx-auto reveal-up" style={{transitionDelay:'80ms'}}>
        Have a question or want to work together? Feel free to reach out. I'm always open to discussing new projects and opportunities.
      </p>
      <div className="max-w-2xl mx-auto">
        <ContactForm
          formData={contactForm}
          onInputChange={handleInputChange}
          onSubmit={handleContactSubmit}
          isSubmitting={isSubmitting}
          submitStatus={submitStatus}
        />
      </div>
    </Section>
);

// Theme related code has been moved to src/context/ThemeContext.js

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [contactForm, setContactForm] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { theme } = useTheme();

  const navigation = [
    'home', 'about', 'education', 'projects', 'skills', 'achievements', 'contact'
  ];

  // Set initial theme class on body
  useEffect(() => {
    document.body.classList.add(theme);
    return () => {
      document.body.classList.remove(theme);
    };
  }, [theme]);

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
          entry.target.classList.add('in-view');
        }
      });
    }, { rootMargin: '-30% 0px -70% 0px' });

    navigation.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      navigation.forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  // Scroll progress bar updater
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      document.documentElement.style.setProperty('--scroll', String(progress));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const buildMailto = (subject, body) => `mailto:shivaramgopishetti8@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    setTimeout(() => {
      try {
        const mailtoLink = buildMailto(
          `Portfolio Contact: Message from ${contactForm.name}`,
          `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`
        );
        window.location.href = mailtoLink;
        setContactForm(INITIAL_FORM);
        setSubmitStatus('success');
      } catch (error) {
        console.error("Mailto link failed:", error);
        setSubmitStatus('error');
      } finally {
        setIsSubmitting(false);
        setTimeout(() => setSubmitStatus('idle'), 4000);
      }
    }, 1000);
  };

  const handleInputChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  return (
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans antialiased">
      <div id="scroll-progress" />
      <div
        className="pointer-events-none fixed inset-0 z-30 transition duration-300"
        style={{
          background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(20, 184, 166, 0.15), transparent 80%)`,
        }}
      />
      <Navbar
        navigation={navigation}
        activeSection={activeSection}
        onNavClick={scrollToSection}
      />
      <main>
        <Home />
        <About />
        <Education />
        <Projects />
        <Skills />
        <Achievements />
        <Contact
            contactForm={contactForm}
            handleInputChange={handleInputChange}
            handleContactSubmit={handleContactSubmit}
            isSubmitting={isSubmitting}
            submitStatus={submitStatus}
        />
      </main>
      <Footer />
      </div>
  );
};

export default App;