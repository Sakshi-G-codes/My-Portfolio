import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Projects", "Contact"];

const PROJECTS = [
  {
    title: "Project Alpha",
    desc: "A full-stack web app built with React and Node.js that streamlines team collaboration.",
    tags: ["React", "Node.js", "MongoDB"],
    link: "#",
  },
  {
    title: "Project Beta",
    desc: "A data visualization dashboard providing real-time analytics and insights.",
    tags: ["Python", "D3.js", "PostgreSQL"],
    link: "#",
  },
  {
    title: "Project Gamma",
    desc: "A mobile-first e-commerce platform with seamless payment integration.",
    tags: ["React Native", "Stripe", "Firebase"],
    link: "#",
  },
];

const SKILLS = ["React", "JavaScript", "Node.js", "MongoDB", "Python", "Tailwind CSS"];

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

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className} style={{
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
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      setStatus("empty");
      return;
    }
    setStatus("sending");
    try {
      // 🔁 Replace with your MongoDB Atlas App Services / backend URL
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
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#fff", color: c.text }}>

      {/* ── Navbar ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.93)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.08)" : "none",
        transition: "all 0.4s ease",
        padding: "0 2rem", display: "flex", alignItems: "center",
        justifyContent: "space-between", height: "64px",
      }}>
        <span onClick={() => scrollTo("hero")} style={{ fontWeight: 800, fontSize: "1.25rem", color: c.text, cursor: "pointer", letterSpacing: "-0.5px" }}>
          Sakshi
        </span>
        <ul style={{ display: "flex", gap: "2rem", listStyle: "none", margin: 0, padding: 0 }}>
          {NAV_LINKS.map(l => (
            <li key={l}>
              <span onClick={() => scrollTo(l.toLowerCase())} style={{ color: "#444", fontWeight: 500, cursor: "pointer", fontSize: "0.95rem", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = c.indigo}
                onMouseLeave={e => e.target.style.color = "#444"}>
                {l}
              </span>
            </li>
          ))}
        </ul>
      </nav>

      {/* ── Hero ── */}
      <section id="hero" style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(135deg,#fff 0%,#f5f7ff 100%)",
        textAlign: "center", padding: "0 1.5rem",
      }}>
        <div style={{ maxWidth: "680px" }}>
          <span style={{ display: "inline-block", background: c.indigoBg, color: c.indigo, borderRadius: "999px", padding: "0.3rem 1rem", fontSize: "0.85rem", fontWeight: 600, marginBottom: "1.25rem", letterSpacing: "0.5px" }}>
            👋 Available for work
          </span>
          <h1 style={{ fontSize: "clamp(2.5rem,6vw,4rem)", fontWeight: 900, color: c.text, margin: "0 0 1rem", lineHeight: 1.1, letterSpacing: "-1.5px" }}>
            Hi, I'm<br />Sakshi
          </h1>
          <p style={{ fontSize: "1.15rem", color: c.sub, lineHeight: 1.7, marginBottom: "2rem" }}>
            Full-stack developer who loves crafting beautiful, fast, and user-friendly web experiences. I turn ideas into products that matter.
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
      <section id="about" style={{ padding: "100px 1.5rem", maxWidth: "900px", margin: "0 auto", borderTop: `1px solid ${c.border}` }}>
        <FadeIn>
          <p style={{ fontSize: "0.8rem", fontWeight: 700, color: c.indigo, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "0.5rem" }}>About Me</p>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 800, color: c.text, margin: "0 0 0.75rem", letterSpacing: "-1px" }}>Who I Am</h2>
          <div style={{ width: "48px", height: "4px", background: c.indigo, borderRadius: "2px", marginBottom: "2rem" }} />
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }}>
          <FadeIn delay={0.1}>
            <p style={{ color: c.sub, lineHeight: 1.85, fontSize: "1.05rem", margin: 0 }}>
              I'm a passionate full-stack developer building modern web applications. I love working at the intersection of design and engineering — making things that look great and work even better.
            </p>
            <p style={{ color: c.sub, lineHeight: 1.85, fontSize: "1.05rem", marginTop: "1rem" }}>
              When I'm not coding, I'm exploring new technologies, contributing to open source.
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
      <section id="projects" style={{ background: "#fafaff", padding: "100px 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <FadeIn>
            <p style={{ fontSize: "0.8rem", fontWeight: 700, color: c.indigo, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "0.5rem" }}>My Work</p>
            <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 800, color: c.text, margin: "0 0 0.75rem", letterSpacing: "-1px" }}>Projects</h2>
            <div style={{ width: "48px", height: "4px", background: c.indigo, borderRadius: "2px", marginBottom: "2rem" }} />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: "1.5rem" }}>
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
                  <a href={p.link} style={{ color: c.indigo, fontWeight: 700, fontSize: "0.9rem", textDecoration: "none" }}>View Project →</a>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" style={{ padding: "100px 1.5rem", maxWidth: "900px", margin: "0 auto" }}>
        <FadeIn>
          <p style={{ fontSize: "0.8rem", fontWeight: 700, color: c.indigo, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "0.5rem" }}>Get In Touch</p>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 800, color: c.text, margin: "0 0 0.75rem", letterSpacing: "-1px" }}>Contact Me</h2>
          <div style={{ width: "48px", height: "4px", background: c.indigo, borderRadius: "2px", marginBottom: "1.5rem" }} />
          <p style={{ color: c.muted, marginBottom: "2rem", maxWidth: "480px" }}>Have a project in mind or just want to say hello? Drop me a message and I'll get back to you soon.</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{ background: "#f9f9ff", borderRadius: "16px", padding: "2.5rem", maxWidth: "560px" }}>
            <label style={{ display: "block", fontWeight: 600, color: "#333", marginBottom: "0.4rem", fontSize: "0.9rem" }}>Name</label>
            <input style={inp} name="name" placeholder="Your name" value={form.name} onChange={handleChange}
              onFocus={e => e.target.style.border = `1.5px solid ${c.indigo}`}
              onBlur={e => e.target.style.border = `1.5px solid ${c.indigoBorder}`} />

            <label style={{ display: "block", fontWeight: 600, color: "#333", marginBottom: "0.4rem", fontSize: "0.9rem" }}>Email</label>
            <input style={inp} name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange}
              onFocus={e => e.target.style.border = `1.5px solid ${c.indigo}`}
              onBlur={e => e.target.style.border = `1.5px solid ${c.indigoBorder}`} />

            <label style={{ display: "block", fontWeight: 600, color: "#333", marginBottom: "0.4rem", fontSize: "0.9rem" }}>Message</label>
            <textarea style={{ ...inp, resize: "vertical", minHeight: "130px" }} name="message" placeholder="Tell me about your project..." value={form.message} onChange={handleChange}
              onFocus={e => e.target.style.border = `1.5px solid ${c.indigo}`}
              onBlur={e => e.target.style.border = `1.5px solid ${c.indigoBorder}`} />

            {status === "empty" && <p style={{ color: "#ee3333", marginBottom: "0.75rem", fontWeight: 600 }}>⚠️ Please fill in all fields.</p>}
            {status === "success" && <p style={{ color: "#22bb55", marginBottom: "0.75rem", fontWeight: 600 }}>✅ Message sent! I'll be in touch soon.</p>}
            {status === "error" && <p style={{ color: "#ee3333", marginBottom: "0.75rem", fontWeight: 600 }}>❌ Something went wrong. Please try again.</p>}

            <button onClick={handleSubmit} disabled={status === "sending"}
              style={{ background: c.text, color: "#fff", border: "none", borderRadius: "8px", padding: "0.85rem 2rem", fontWeight: 700, fontSize: "1rem", cursor: "pointer", width: "100%", boxShadow: "0 4px 18px rgba(0,0,0,0.15)", transition: "transform 0.2s, box-shadow 0.2s", opacity: status === "sending" ? 0.7 : 1 }}
              onMouseEnter={e => { if (status !== "sending") { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 24px rgba(0,0,0,0.2)"; } }}
              onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 4px 18px rgba(0,0,0,0.15)"; }}>
              {status === "sending" ? "Sending..." : "Send Message →"}
            </button>
          </div>
        </FadeIn>
      </section>

      {/* ── Footer ── */}
      <footer style={{ textAlign: "center", padding: "2.5rem 1rem", color: "#aaa", fontSize: "0.88rem", borderTop: `1px solid ${c.border}` }}>
        <p>© {new Date().getFullYear()} Your Name · Built with React & MongoDB Atlas</p>
      </footer>
    </div>
  );
}