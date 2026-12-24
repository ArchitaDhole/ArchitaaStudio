
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  Palette,
  Smartphone,
  Layers,
  Send,
  Menu,
  X,
  Mail,
  CheckCircle2,
  CircleAlert,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Globe,
  Sparkles,
  Monitor,
  Clock3,
  Sun,
  Moon,
} from "lucide-react";
import { supabase } from "./supabase";
import "./App.css";

const OWNER_EMAIL = "architaacdhole@gmail.com";

const projects = [
  {
    name: "Professor Portfolio",
    category: "Personal Portfolio",
    description:
      "A professional academic portfolio for showcasing education, experience, research and achievements.",
    tags: ["React", "Responsive", "Portfolio"],
    number: "01",
  },
  {
    name: "Healthcare Website",
    category: "Medical & Healthcare",
    description:
      "A welcoming website concept for a doctor or clinic with services, information and appointment enquiries.",
    tags: ["Web Design", "UI/UX", "Healthcare"],
    number: "02",
  },
  {
    name: "Legal Professional",
    category: "Professional Services",
    description:
      "A refined portfolio concept for a legal professional with practice areas, credentials and contact details.",
    tags: ["Portfolio", "Modern UI", "Responsive"],
    number: "03",
  },
  {
    name: "Vedansh Kitchen",
    category: "Small Business",
    description:
      "A traditional product-focused website concept designed to introduce a local food business online.",
    tags: ["Business", "Branding", "Web"],
    number: "04",
  },
];

const services = [
  {
    icon: Palette,
    title: "Website Design",
    description:
      "Clean, modern and visually engaging designs that reflect your brand and goals.",
  },
  {
    icon: Code2,
    title: "Website Development",
    description:
      "Responsive websites built with reliable code and a focus on usability.",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Websites that adapt smoothly to mobile phones, tablets and desktops.",
  },
  {
    icon: Layers,
    title: "Portfolio Websites",
    description:
      "Personal websites that highlight your experience, achievements and work.",
  },
];

const faqs = [
  {
    question: "What kind of websites do you create?",
    answer:
      "I create personal portfolios, professional websites, small-business websites and custom web experiences.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Yes. Responsive design is part of the development process so the website adapts to different screen sizes.",
  },
  {
    question: "How do I get started?",
    answer:
      "Submit your project enquiry through the contact form. Share your idea, requirements and budget, and we can discuss the next steps.",
  },
  {
    question: "Can I request changes to the design?",
    answer:
      "Yes. The design process includes discussing your requirements and refining the website to suit your project.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [isDashboard, setIsDashboard] = useState(
    window.location.hash === "#dashboard"
  );

  // Light theme by default, but preserve a visitor's saved preference.
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem("architaa-theme");
      return savedTheme || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    const handleHash = () => {
      setIsDashboard(window.location.hash === "#dashboard");
    };

    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("architaa-theme", theme);
    } catch {
      // Theme still works for this session if storage is unavailable.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  if (isDashboard) {
    return <Dashboard />;
  }

  return (
    <div className={`site ${theme === "light" ? "light-theme" : ""}`}>
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">A</span>
          <span>
            Architaa<span className="brand-light"> studio</span>
          </span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>
          <a href="#work" onClick={() => setMenuOpen(false)}>
            Work
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>
            FAQs
          </a>
          <a
            href="#contact"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </nav>

        <div className="navbar-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              DESIGN · DEVELOP · DELIVER
            </div>

            <h1>
              Web Developer
              <br />
              in Pune.
              <br />
              <span className="gradient-text">
                Building Your Digital Presence.
              </span>
            </h1>

            <p className="hero-description">
              Architaa Studio designs and develops modern, responsive websites
              for professionals, creators and businesses in Pune and beyond—
              helping every brand build a confident digital presence.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="button button-primary">
                Start a Project <ArrowUpRight size={18} />
              </a>
              <a href="#work" className="button button-secondary">
                Explore My Work
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/ArchitaDhole"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 size={19} />
              </a>
              <a
                href="https://www.linkedin.com/in/archita-dhole-81a236439"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Globe size={19} />
              </a>
              <a href="mailto:architaacdhole@gmail.com" aria-label="Email">
                <Mail size={19} />
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-glow" />
            <div className="art-card">
              <div className="art-top">
                <span className="art-dot red" />
                <span className="art-dot yellow" />
                <span className="art-dot green" />
                <span className="art-file">creative-space.jsx</span>
              </div>

              <div className="art-code">
                <p>
                  <span className="code-purple">const</span> idea ={" "}
                  <span className="code-orange">"Your vision"</span>;
                </p>
                <p>
                  <span className="code-purple">const</span> design ={" "}
                  <span className="code-orange">"Your identity"</span>;
                </p>
                <p>
                  <span className="code-purple">const</span> website = {"{"}
                </p>
                <p className="indent">
                  responsive: <span className="code-blue">true</span>,
                </p>
                <p className="indent">
                  creative: <span className="code-blue">true</span>,
                </p>
                <p className="indent">
                  custom: <span className="code-blue">true</span>
                </p>
                <p>{"};"}</p>
                <p className="code-comment">
                  // Let's build something meaningful.
                </p>
              </div>

              <div className="art-bottom">
                <Sparkles size={16} />
                <span>Building Your Digital Presence.</span>
              </div>
            </div>

            <div className="floating-card floating-one">
              <Monitor size={19} />
              <span>Modern websites</span>
            </div>

            <div className="floating-card floating-two">
              <Smartphone size={19} />
              <span>Responsive layouts</span>
            </div>
          </div>
        </section>

        <section className="stats section">
          <div className="stat">
            <strong>01</strong>
            <span>Personal attention</span>
          </div>
          <div className="stat">
            <strong>100%</strong>
            <span>Custom design</span>
          </div>
          <div className="stat">
            <strong>∞</strong>
            <span>Ideas welcome</span>
          </div>
          <div className="stat">
            <strong>All devices</strong>
            <span>Responsive websites</span>
          </div>
        </section>

        <section className="section" id="services">
          <div className="section-heading">
            <span className="section-label">WHAT I DO</span>
            <h2>
              Websites with <span className="gradient-text">purpose.</span>
            </h2>
            <p>
              From the first idea to the final experience, I help turn your
              requirements into a website you can be proud of.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article className="service-card" key={service.title}>
                  <div className="service-icon">
                    <Icon size={23} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contact" className="text-link">
                    Discuss your project <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-heading heading-row">
            <div>
              <span className="section-label">SELECTED CONCEPTS</span>
              <h2>
                A glimpse of <span className="gradient-text">my work.</span>
              </h2>
              <p>
                Website concepts created for different professional and
                business needs.
              </p>
            </div>

            <a
              href="https://github.com/ArchitaDhole"
              target="_blank"
              rel="noreferrer"
              className="button button-secondary"
            >
              View GitHub <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-visual visual-${project.number}`}>
                  <div className="visual-window">
                    <div className="visual-bar">
                      <span />
                      <span />
                      <span />
                    </div>

                    <div className="visual-content">
                      <div className="visual-line wide" />
                      <div className="visual-line medium" />
                      <div className="visual-boxes">
                        <div />
                        <div />
                        <div />
                      </div>
                    </div>
                  </div>

                  <span className="project-number">{project.number}</span>
                </div>

                <div className="project-info">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="about-card">
            <div className="about-mark">
              A<span>.</span>
            </div>

            <div className="about-content">
              <span className="section-label">ABOUT THE DEVELOPER</span>
              <h2>
                Hello, I'm <span className="gradient-text">Archita.</span>
              </h2>
              <h3>Archita Chhaya Mahesh Dhole</h3>
              <p>
                I'm a Computer Engineering student and web developer who enjoys
                combining design, technology and creativity to build useful
                digital experiences.
              </p>
              <p>
                My approach is simple: understand the idea, create a thoughtful
                design, and build a website that works beautifully across
                devices.
              </p>

              <a
                href="https://www.linkedin.com/in/archita-dhole-81a236439"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Connect on LinkedIn <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="section process-section">
          <div className="section-heading">
            <span className="section-label">HOW IT WORKS</span>
            <h2>
              A simple process.{" "}
              <span className="gradient-text">Great results.</span>
            </h2>
          </div>

          <div className="process-grid">
            <div className="process-item">
              <span className="process-number">01</span>
              <MessageSquare size={23} />
              <h3>Understand</h3>
              <p>We discuss your goals, audience, requirements and ideas.</p>
            </div>

            <div className="process-item">
              <span className="process-number">02</span>
              <Palette size={23} />
              <h3>Design</h3>
              <p>A visual direction is shaped around your brand and purpose.</p>
            </div>

            <div className="process-item">
              <span className="process-number">03</span>
              <Code2 size={23} />
              <h3>Develop</h3>
              <p>Your website is built, tested and made responsive.</p>
            </div>

            <div className="process-item">
              <span className="process-number">04</span>
              <Globe size={23} />
              <h3>Launch</h3>
              <p>Your digital presence is ready to go live.</p>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="section-heading">
            <span className="section-label">QUESTIONS?</span>
            <h2>
              Good to <span className="gradient-text">know.</span>
            </h2>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <button
                className={`faq-item ${activeFaq === index ? "active" : ""}`}
                key={faq.question}
                onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
              >
                <div className="faq-question">
                  <span>{faq.question}</span>
                  <span className="faq-plus">
                    {activeFaq === index ? "−" : "+"}
                  </span>
                </div>

                {activeFaq === index && (
                  <p className="faq-answer">{faq.answer}</p>
                )}
              </button>
            ))}
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="footer">
        <a href="#home" className="brand">
          <span className="brand-icon">A</span>
          <span>
            Architaa<span className="brand-light"> studio</span>
          </span>
        </a>

        <p>Building Your Digital Presence.</p>

        <div className="footer-links">
          <a href="mailto:architaacdhole@gmail.com">
            <Mail size={17} />
          </a>

          <a
            href="https://github.com/ArchitaDhole"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={17} />
          </a>

          <a
            href="https://www.linkedin.com/in/archita-dhole-81a236439"
            target="_blank"
            rel="noreferrer"
          >
            <Globe size={17} />
          </a>

          <a href="#dashboard" aria-label="Owner dashboard">
            <LayoutDashboard size={17} />
          </a>
        </div>

        <span className="copyright">
          © {new Date().getFullYear()} Archita Chhaya Mahesh Dhole
        </span>
      </footer>
    </div>
  );
}

function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    project_type: "Portfolio Website",
    budget: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const update = (event) => {
    const { name, value } = event.target;

    if (name === "mobile") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);

      setForm((prev) => ({
        ...prev,
        mobile: digitsOnly,
      }));

      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submit = async (event) => {
    event.preventDefault();

    if (!/^\d{10}$/.test(form.mobile)) {
      setResult({
        type: "error",
        text: "Please enter exactly 10 digits for your mobile number.",
      });
      return;
    }

    setLoading(true);
    setResult(null);

    const { error } = await supabase.from("enquiries").insert([
      {
        name: form.name.trim(),
        email: form.email.trim(),
        mobile: form.mobile,
        project_type: form.project_type,
        budget: form.budget || null,
        message: form.message.trim(),
      },
    ]);

    setLoading(false);

    if (error) {
      console.error(error);
      setResult({
        type: "error",
        text: "Your enquiry couldn't be sent. Please try again in a moment.",
      });
      return;
    }

    setResult({
      type: "success",
      text: "Your enquiry has been received! I'll get back to you soon.",
    });

    setForm({
      name: "",
      email: "",
      mobile: "",
      project_type: "Portfolio Website",
      budget: "",
      message: "",
    });
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="contact-copy">
        <span className="section-label">LET'S CREATE SOMETHING</span>
        <h2>
          Have an idea?
          <br />
          <span className="gradient-text">Let's make it real.</span>
        </h2>

        <p>
          Tell me a little about your project. Whether you have a clear plan
          or just the beginning of an idea, let's talk.
        </p>

        <a href="mailto:architaacdhole@gmail.com" className="contact-email">
          <Mail size={19} />
          architaacdhole@gmail.com
        </a>

        <div className="contact-note">
          <Clock3 size={17} />
          <span>Every project starts with a conversation.</span>
        </div>
      </div>

      <form className="contact-form" onSubmit={submit}>
        <div className="form-row">
          <label>
            Your name *
            <input
              name="name"
              value={form.name}
              onChange={update}
              placeholder="Full name"
              required
              maxLength={100}
            />
          </label>

          <label>
            Email address *
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={update}
              placeholder="you@example.com"
              required
              maxLength={200}
            />
          </label>
        </div>

        <label>
          Mobile number *
          <input
            name="mobile"
            type="tel"
            inputMode="numeric"
            pattern="[0-9]{10}"
            value={form.mobile}
            onChange={update}
            placeholder="10-digit mobile number"
            required
            minLength={10}
            maxLength={10}
            title="Enter exactly 10 digits"
          />
        </label>

        <label>
          What are you looking for? *
          <select
            name="project_type"
            value={form.project_type}
            onChange={update}
            required
          >
            <option>Portfolio Website</option>
            <option>Business Website</option>
            <option>Professional Website</option>
            <option>Landing Page</option>
            <option>Website Redesign</option>
            <option>Other / Not Sure Yet</option>
          </select>
        </label>

        <label>
          Approximate budget
          <select
            name="budget"
            value={form.budget}
            onChange={update}
          >
            <option value="">Prefer to discuss</option>
            <option>Below ₹5,000</option>
            <option>₹5,000 – ₹10,000</option>
            <option>₹10,000 – ₹25,000</option>
            <option>₹25,000+</option>
          </select>
        </label>

        <label>
          Tell me about your project *
          <textarea
            name="message"
            value={form.message}
            onChange={update}
            placeholder="Your idea, requirements, goals or anything you'd like to share..."
            rows={5}
            required
            maxLength={5000}
          />
        </label>

        <button
          className="button button-primary submit-button"
          type="submit"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Enquiry"}
          {loading ? null : <Send size={17} />}
        </button>

        {result && (
          <div className={`form-result ${result.type}`}>
            {result.type === "success" ? (
              <CheckCircle2 size={18} />
            ) : (
              <CircleAlert size={18} />
            )}
            {result.text}
          </div>
        )}

        <p className="form-privacy">
          Your information is used only to respond to your project enquiry.
        </p>
      </form>
    </section>
  );
}

function Dashboard() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState(OWNER_EMAIL);
  const [password, setPassword] = useState("");
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      setSession(currentSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session?.user?.email === OWNER_EMAIL) {
      loadEnquiries();
    } else {
      setEnquiries([]);
    }
  }, [session]);

  const loadEnquiries = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setEnquiries(data || []);
    }

    setLoading(false);
  };

  const login = async (event) => {
    event.preventDefault();
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.hash = "";
  };

  if (loading && !session) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  if (!session) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-login">
          <a href="#" className="brand">
            <span className="brand-icon">A</span>
            <span>
              Architaa<span className="brand-light"> studio</span>
            </span>
          </a>

          <span className="section-label">PRIVATE ADMIN AREA</span>
          <h1>Owner Login</h1>
          <p>Sign in to view your website enquiries.</p>

          <form onSubmit={login}>
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            <button className="button button-primary" type="submit">
              Sign In
            </button>
          </form>

          {error && <p className="dashboard-error">{error}</p>}

          <a href="#" className="dashboard-back">
            ← Back to website
          </a>
        </div>
      </div>
    );
  }

  if (session.user.email !== OWNER_EMAIL) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-login">
          <h1>Access restricted</h1>
          <p>This account is not authorized to view enquiries.</p>
          <button className="button button-primary" onClick={logout}>
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <header className="dashboard-header">
          <a href="#" className="brand">
            <span className="brand-icon">A</span>
            <span>
              Architaa<span className="brand-light"> studio</span>
            </span>
          </a>

          <button className="button button-secondary" onClick={logout}>
            <LogOut size={17} /> Sign Out
          </button>
        </header>

        <div className="dashboard-title">
          <div>
            <span className="section-label">PRIVATE DASHBOARD</span>
            <h1>Project enquiries</h1>
            <p>Welcome, Archita. Here's what visitors have sent you.</p>
          </div>

          <button
            className="button button-secondary"
            onClick={loadEnquiries}
          >
            Refresh
          </button>
        </div>

        <div className="dashboard-count">
          <MessageSquare size={20} />
          <strong>{enquiries.length}</strong>
          <span>Total enquiries</span>
        </div>

        {error && <p className="dashboard-error">{error}</p>}

        {loading ? (
          <p>Loading enquiries...</p>
        ) : enquiries.length === 0 ? (
          <div className="empty-state">
            <MessageSquare size={30} />
            <h3>No enquiries yet</h3>
            <p>New website enquiries will appear here.</p>
          </div>
        ) : (
          <div className="enquiries-list">
            {enquiries.map((item) => (
              <article className="enquiry-card" key={item.id}>
                <div className="enquiry-top">
                  <div>
                    <span className="enquiry-date">
                      {new Date(item.created_at).toLocaleString()}
                    </span>

                    <h3>{item.name}</h3>

                    <a href={`mailto:${item.email}`}>{item.email}</a>

                    {item.mobile && (
                      <p className="enquiry-mobile">
                        Mobile:{" "}
                        <a href={`tel:${item.mobile}`}>
                          {item.mobile}
                        </a>
                      </p>
                    )}
                  </div>
                </div>

                <div className="enquiry-meta">
                  <span>{item.project_type}</span>
                  {item.budget && <span>{item.budget}</span>}
                </div>

                <p className="enquiry-message">{item.message}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
