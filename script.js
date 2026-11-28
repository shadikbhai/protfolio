:root {
  --bg: #0b1120;
  --bg-glow: radial-gradient(circle at top right, rgba(56, 189, 248, 0.14), transparent 45%),
             radial-gradient(circle at bottom left, rgba(139, 92, 246, 0.14), transparent 45%);
  --surface: rgba(30, 41, 59, 0.65);
  --surface-hover: rgba(30, 41, 59, 0.9);
  --text: #f8fafc;
  --muted: #94a3b8;
  --accent: #38bdf8;
  --accent-2: #818cf8;
  --border: rgba(148, 163, 184, 0.18);
  --shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}

body.light-mode {
  --bg: #f1f5f9;
  --bg-glow: radial-gradient(circle at top right, rgba(56, 189, 248, 0.18), transparent 45%),
             radial-gradient(circle at bottom left, rgba(139, 92, 246, 0.15), transparent 45%);
  --surface: rgba(255, 255, 255, 0.85);
  --surface-hover: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --accent: #0284c7;
  --accent-2: #6366f1;
  --border: rgba(15, 23, 42, 0.1);
  --shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
}

body {
  background-color: var(--bg);
  background-image: var(--bg-glow);
  background-attachment: fixed;
  color: var(--text);
  font-family: 'Poppins', sans-serif;
  line-height: 1.6;
  transition: background-color 0.3s, color 0.3s;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 8%;
  background: var(--surface);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text);
  text-decoration: none;
}

.logo span {
  color: var(--accent);
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 2rem;
}

.nav-links a {
  color: var(--muted);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-links a:hover {
  color: var(--accent);
}

.theme-btn {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border);
  padding: 0.45rem 1rem;
  border-radius: 999px;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.theme-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.hero {
  min-height: 82vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 4rem 8%;
}

.profile-ring {
  padding: 5px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  box-shadow: 0 0 30px rgba(56, 189, 248, 0.35);
  margin-bottom: 1.5rem;
}

.profile-img {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  border: 4px solid var(--bg);
}

.subtitle {
  color: var(--accent);
  font-weight: 600;
  letter-spacing: 1px;
  margin-bottom: 0.3rem;
}

.hero h1 {
  font-size: 2.8rem;
  line-height: 1.2;
  margin-bottom: 0.8rem;
  background: linear-gradient(135deg, var(--text), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.tagline {
  color: var(--muted);
  max-width: 560px;
  margin-bottom: 2rem;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
}

.btn {
  display: inline-block;
  padding: 0.8rem 1.7rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  font-family: inherit;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
}

.btn.primary {
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  color: #ffffff;
  border: none;
  box-shadow: 0 6px 20px rgba(56, 189, 248, 0.3);
}

.btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(56, 189, 248, 0.45);
}

.btn.primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.btn.secondary {
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
}

.btn.secondary:hover {
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-2px);
}

.section {
  padding: 4.5rem 8%;
  max-width: 1100px;
  margin: 0 auto;
}

.section h2 {
  font-size: 2rem;
  margin-bottom: 1.8rem;
  position: relative;
  display: inline-block;
}

.section h2::after {
  content: "";
  display: block;
  width: 50%;
  height: 3px;
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  border-radius: 2px;
  margin-top: 6px;
}

.about-text {
  color: var(--muted);
  max-width: 720px;
  font-size: 1.05rem;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 1.2rem;
}

.skill-card {
  background: var(--surface);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border);
  padding: 1.3rem;
  border-radius: 12px;
  text-align: center;
  font-weight: 600;
  box-shadow: var(--shadow);
  transition: transform 0.25s, border-color 0.25s;
}

.skill-card:hover {
  transform: translateY(-5px);
  border-color: var(--accent);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 1.5rem;
}

.project-card {
  background: var(--surface);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border);
  padding: 1.8rem;
  border-radius: 14px;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.25s, border-color 0.25s;
}

.project-card:hover {
  transform: translateY(-6px);
  border-color: var(--accent);
}

.project-card h3 {
  margin-bottom: 0.6rem;
  font-size: 1.2rem;
}

.project-card p {
  color: var(--muted);
  font-size: 0.92rem;
  margin-bottom: 1.2rem;
}

.tech {
  color: var(--accent);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 2rem;
  align-items: start;
}

.contact-info {
  background: var(--surface);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border);
  padding: 1.8rem;
  border-radius: 14px;
  box-shadow: var(--shadow);
}

.contact-info p {
  margin-bottom: 0.8rem;
  color: var(--muted);
}

.contact-info strong {
  color: var(--text);
}

.contact-info a {
  color: var(--accent);
  text-decoration: none;
}

.contact-info a:hover {
  text-decoration: underline;
}

.social-links {
  display: flex;
  gap: 0.8rem;
  margin-top: 1.2rem;
  flex-wrap: wrap;
}

.social-links a {
  padding: 0.45rem 1rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  transition: all 0.2s;
}

.social-links a:hover {
  border-color: var(--accent);
  background: rgba(56, 189, 248, 0.1);
  text-decoration: none;
}

.contact-form {
  background: var(--surface);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border);
  padding: 1.8rem;
  border-radius: 14px;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-form input,
.contact-form textarea {
  background: rgba(15, 23, 42, 0.35);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 0.9rem 1rem;
  border-radius: 10px;
  font-family: inherit;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s;
}

body.light-mode .contact-form input,
body.light-mode .contact-form textarea {
  background: rgba(241, 245, 249, 0.8);
}

.contact-form input:focus,
.contact-form textarea:focus {
  border-color: var(--accent);
}

.form-status {
  font-size: 0.9rem;
  font-weight: 500;
  min-height: 1.2rem;
}

.form-status.success {
  color: #22c55e;
}

.form-status.error {
  color: #f87171;
}

footer {
  text-align: center;
  padding: 2.5rem 8%;
  color: var(--muted);
  font-size: 0.9rem;
  border-top: 1px solid var(--border);
  margin-top: 2rem;
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }
  .hero h1 {
    font-size: 2.1rem;
  }
  .contact-wrapper {
    grid-template-columns: 1fr;
  }
}
