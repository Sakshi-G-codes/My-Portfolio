import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Projects", "Contact"];

const PROJECTS = [
  {
    title: "VitalNest",
    desc: "MERN-based healthcare platform connecting multiple stakeholders to streamline operations.",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    link: "https://github.com/Sakshi-G-codes/VitalNest_Mern_Solution",
  },
  {
    title: "Smart Email Assistant",
    desc: "Built an AI-powered system for generating context-aware email replies and managing emails.",
    tags: ["JWT", "bcrypt", "vector store", "React", "Node.js", "MongoDB"],
    link: "https://github.com/Sakshi-G-codes/Smart_Email_Automation_system",
  },
  {
    title: "EduHabit",
    desc: "Full-stack application to help students track goals, daily check-ins, streaks, and study sessions.",
    tags: ["React", "Node.js", "Express.js", "MySQL"],
    link: "https://github.com/Sakshi-G-codes/EDU-Habit",
  },
];

const SKILLS = ["React", "JavaScript", "MySQL", "MongoDB", "Java", "HTML", "CSS"];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

const c = {
  indigo: "#5555ee",
  indigoBg: "#f0f0ff",
  indigoBorder: "#e0e0ff",
  text: "#111",
  sub: "#555",
  muted: "#666",
  border: "#f0f0f0",
};

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const scrollTo = (id) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) { setStatus("empty"); return; }
    setStatus("sending");
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inp = {
    width: "100%", padding: "0.75rem 1rem", borderRadius: "8px",
    border: `1.5px solid ${c.indigoBorder}`, fontSize: "0.95rem",
    marginBottom: "1.25rem", outline: "none", boxSizing: "border-box",
    background: "#fff", color: c.text, fontFamily: "inherit",
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#fff", color: c.text, overflowX: "hidden" }}>

      {/* ── Navbar ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.93)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.08)" : "none",
        transition: "all 0.4s ease",
        padding: "0 1.5rem", display: "flex", alignItems: "center",
        justifyContent: "space-between", height: "64px",
      }}>
        <span onClick={() => scrollTo("hero")} style={{ fontWeight: 800, fontSize: "1.25rem", color: c.text, cursor: "pointer", letterSpacing: "-0.5px" }}>
          Sakshi
        </span>

        {/* Desktop Nav */}
        {!isMobile && (
          <ul style={{ display: "flex", gap: "2rem", listStyle: "none", margin: 0, padding: 0 }}>
            {NAV_LINKS.map(l => (
              <li key={l}>
                <span onClick={() => scrollTo(l.toLowerCase())}
                  style={{ color: "#444", fontWeight: 500, cursor: "pointer", fontSize: "0.95rem", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = c.indigo}
                  onMouseLeave={e => e.target.style.color = "#444"}>
                  {l}
                </span>
              </li>
            ))}
          </ul>
        )}

        {/* Hamburger */}
        {isMobile && (
          <div onClick={() => setMenuOpen(m => !m)} style={{ cursor: "pointer", display: "flex", flexDirection: "column", gap: "5px", padding: "4px" }}>
            <div style={{ width: "22px", height: "2px", background: c.text, borderRadius: "2px", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
            <div style={{ width: "22px", height: "2px", background: c.text, borderRadius: "2px", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
            <div style={{ width: "22px", height: "2px", background: c.text, borderRadius: "2px", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
          </div>
        )}
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMobile && (
        <div style={{
          position: "fixed", top: "64px", left: 0, right: 0, zIndex: 99,
          background: "rgba(255,255,255,0.98)",
          borderBottom: `1px solid ${c.border}`,
          maxHeight: menuOpen ? "200px" : "0px",
          overflow: "hidden",
          transition: "max-height 0.35s ease",
        }}>
          {NAV_LINKS.map(l => (
            <div key={l} onClick={() => scrollTo(l.toLowerCase())}
              style={{ padding: "1rem 1.5rem", color: "#444", fontWeight: 500, cursor: "pointer", fontSize: "1rem", borderBottom: `1px solid ${c.border}` }}
              onMouseEnter={e => e.currentTarget.style.color = c.indigo}
              onMouseLeave={e => e.currentTarget.style.color = "#444"}>
              {l}
            </div>
          ))}
        </div>
      )}

      {/* ── Hero ── */}
      <section id="hero" style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(135deg,#fff 0%,#f5f7ff 100%)",
        textAlign: "center", padding: "0 1.5rem",
      }}>
        <div style={{ maxWidth: "680px", width: "100%" }}>
          <span style={{ display: "inline-block", background: c.indigoBg, color: c.indigo, borderRadius: "999px", padding: "0.3rem 1rem", fontSize: "0.85rem", fontWeight: 600, marginBottom: "1.25rem", letterSpacing: "0.5px" }}>
            👋 Available for work
          </span>
          <h1 style={{ fontSize: "clamp(2.2rem,8vw,4rem)", fontWeight: 900, color: c.text, margin: "0 0 1rem", lineHeight: 1.1, letterSpacing: "-1.5px" }}>
            Hi, I'm<br />Sakshi
          </h1>
          <p style={{ fontSize: "clamp(1rem,3vw,1.15rem)", color: c.sub, lineHeight: 1.7, marginBottom: "2rem", padding: "0 0.5rem" }}>
            Full-stack developer passionate about building scalable web applications using modern technologies.
          </p>
          <button onClick={() => scrollTo("contact")}
            style={{ background: c.text, color: "#fff", border: "none", borderRadius: "8px", padding: "0.85rem 2rem", fontWeight: 700, fontSize: "1rem", cursor: "pointer", boxShadow: "0 4px 18px rgba(0,0,0,0.15)", transition: "transform 0.2s, box-shadow 0.2s" }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 24px rgba(0,0,0,0.2)"; }}
            onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 4px 18px rgba(0,0,0,0.15)"; }}>
            Get in Touch →
          </button>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" style={{ padding: "80px 1.5rem", maxWidth: "900px", margin: "0 auto", borderTop: `1px solid ${c.border}` }}>
        <FadeIn>
          <p style={{ fontSize: "0.8rem", fontWeight: 700, color: c.indigo, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "0.5rem" }}>About Me</p>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 800, color: c.text, margin: "0 0 0.75rem", letterSpacing: "-1px" }}>Who I Am</h2>
          <div style={{ width: "48px", height: "4px", background: c.indigo, borderRadius: "2px", marginBottom: "2rem" }} />
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "2rem" : "3rem", alignItems: "start" }}>
          <FadeIn delay={0.1}>
            <p style={{ color: c.sub, lineHeight: 1.85, fontSize: "1.05rem", margin: 0 }}>
              I'm a passionate full-stack developer passionate about building scalable and user-friendly web applications. I enjoy working with technologies like React, Node.js, and MongoDB to create efficient digital solutions.
            </p>
            <p style={{ color: c.sub, lineHeight: 1.85, fontSize: "1.05rem", marginTop: "1rem" }}>
              I'm continuously improving my skills in web development and data structures by building real-world projects and exploring new technologies.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p style={{ fontWeight: 700, color: c.text, marginBottom: "0.75rem" }}>Tech I work with</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
              {SKILLS.map(sk => (
                <span key={sk} style={{ background: c.indigoBg, color: c.indigo, borderRadius: "6px", padding: "0.4rem 0.9rem", fontSize: "0.85rem", fontWeight: 600, border: `1px solid ${c.indigoBorder}` }}>{sk}</span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Projects ── */}
      <section id="projects" style={{ background: "#fafaff", padding: "80px 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <FadeIn>
            <p style={{ fontSize: "0.8rem", fontWeight: 700, color: c.indigo, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "0.5rem" }}>My Work</p>
            <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 800, color: c.text, margin: "0 0 0.75rem", letterSpacing: "-1px" }}>Projects</h2>
            <div style={{ width: "48px", height: "4px", background: c.indigo, borderRadius: "2px", marginBottom: "2rem" }} />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill,minmax(260px,1fr))", gap: "1.5rem" }}>
            {PROJECTS.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.1}>
                <div style={{ background: "#fff", borderRadius: "14px", padding: "1.75rem", boxShadow: "0 2px 20px rgba(0,0,0,0.07)", border: `1px solid ${c.border}`, transition: "transform 0.25s, box-shadow 0.25s" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 12px 36px rgba(0,0,0,0.12)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 20px rgba(0,0,0,0.07)"; }}>
                  <p style={{ fontWeight: 800, fontSize: "1.1rem", color: c.text, marginBottom: "0.6rem" }}>{p.title}</p>
                  <p style={{ color: c.muted, fontSize: "0.93rem", lineHeight: 1.65, marginBottom: "1rem" }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1rem" }}>
                    {p.tags.map(t => <span key={t} style={{ background: c.indigoBg, color: c.indigo, borderRadius: "5px", padding: "0.2rem 0.6rem", fontSize: "0.75rem", fontWeight: 600 }}>{t}</span>)}
                  </div>
                  <a href={p.link} target="_blank" rel="noreferrer" style={{ color: c.indigo, fontWeight: 700, fontSize: "0.9rem", textDecoration: "none" }}>View Project →</a>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" style={{ padding: "80px 1.5rem", maxWidth: "900px", margin: "0 auto" }}>
        <FadeIn>
          <p style={{ fontSize: "0.8rem", fontWeight: 700, color: c.indigo, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "0.5rem" }}>Get In Touch</p>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 800, color: c.text, margin: "0 0 0.75rem", letterSpacing: "-1px" }}>Contact Me</h2>
          <div style={{ width: "48px", height: "4px", background: c.indigo, borderRadius: "2px", marginBottom: "1.5rem" }} />
          <p style={{ color: c.muted, marginBottom: "2.5rem", maxWidth: "480px" }}>Have a project in mind or just want to say hello? Reach out through any of the platforms below — I'd love to connect!</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: "1.25rem", maxWidth: "600px" }}>

            {/* Email */}
            <a href="mailto:sakshi31692@gmail.com"
              style={{ flex: 1, textDecoration: "none", background: "#f9f9ff", border: `1.5px solid ${c.indigoBorder}`, borderRadius: "14px", padding: "1.5rem", display: "flex", alignItems: "center", gap: "1rem", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(85,85,238,0.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: c.indigoBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", flexShrink: 0 }}>📧</div>
              <div>
                <p style={{ fontWeight: 700, color: c.text, fontSize: "0.95rem", margin: 0 }}>Email</p>
              </div>
            </a>

            {/* LinkedIn */}
            <a href="https://linkedin.com/in/sakshi-g-ise" target="_blank" rel="noreferrer"
              style={{ flex: 1, textDecoration: "none", background: "#f9f9ff", border: `1.5px solid ${c.indigoBorder}`, borderRadius: "14px", padding: "1.5rem", display: "flex", alignItems: "center", gap: "1rem", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(85,85,238,0.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: c.indigoBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", flexShrink: 0 }}><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="#0077b5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></div>
              <div>
                <p style={{ fontWeight: 700, color: c.text, fontSize: "0.95rem", margin: 0 }}>LinkedIn</p>
              </div>
            </a>

            {/* GitHub */}
            <a href="https://github.com/Sakshi-G-codes" target="_blank" rel="noreferrer"
              style={{ flex: 1, textDecoration: "none", background: "#f9f9ff", border: `1.5px solid ${c.indigoBorder}`, borderRadius: "14px", padding: "1.5rem", display: "flex", alignItems: "center", gap: "1rem", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(85,85,238,0.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: c.indigoBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", flexShrink: 0 }}><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="#111"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></div>
              <div>
                <p style={{ fontWeight: 700, color: c.text, fontSize: "0.95rem", margin: 0 }}>GitHub</p>
              </div>
            </a>

          </div>
        </FadeIn>
      </section>

      {/* ── Footer ── */}
      <footer style={{ textAlign: "center", padding: "2.5rem 1rem", color: "#aaa", fontSize: "0.88rem", borderTop: `1px solid ${c.border}` }}>
        <p>© {new Date().getFullYear()} Sakshi G</p>
      </footer>
    </div>
  );
}