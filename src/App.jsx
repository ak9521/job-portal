import { useState, useEffect, useCallback } from "react";

const COLORS = {
  bg: "#0A0E1A",
  surface: "#111827",
  card: "#1A2236",
  border: "#1E2D45",
  accent: "#3B82F6",
  accentGlow: "#60A5FA",
  gold: "#F59E0B",
  green: "#10B981",
  red: "#EF4444",
  purple: "#8B5CF6",
  text: "#F1F5F9",
  muted: "#64748B",
  subtle: "#334155",
};

const FONT = "'DM Mono', 'Courier New', monospace";
const SANS = "'DM Sans', 'Segoe UI', sans-serif";

const SAMPLE_JOBS_EXPERIENCED = [
  {
    id: 1,
    title: "Senior Full Stack Developer",
    company: "TechNova Solutions",
    location: "Hyderabad, India (Hybrid)",
    experience: "3-6 years",
    salary: "₹18-28 LPA",
    applicants: 47,
    daysPosted: 2,
    perks: ["Health Insurance", "WFH Flexibility", "ESOP", "Learning Budget"],
    description: "We are looking for a Senior Full Stack Developer proficient in React, Node.js, and AWS to join our product team. You will architect scalable solutions for our SaaS platform serving 50K+ users.",
    skills: ["React", "Node.js", "AWS", "PostgreSQL", "Docker"],
    recruiter: { name: "Priya Sharma", email: "priya.sharma@technova.io", phone: "+91 9876543210", linkedin: "linkedin.com/in/priyasharma-hr" },
  },
  {
    id: 2,
    title: "DevOps Engineer",
    company: "CloudBridge Inc.",
    location: "Bangalore, India (Remote)",
    experience: "3-5 years",
    salary: "₹15-22 LPA",
    applicants: 31,
    daysPosted: 4,
    perks: ["Remote First", "Annual Bonus", "Stock Options", "Gym Allowance"],
    description: "Join our DevOps team to build and maintain CI/CD pipelines, manage Kubernetes clusters, and drive infrastructure automation across our cloud-native platform.",
    skills: ["Kubernetes", "Terraform", "Jenkins", "AWS/GCP", "Python"],
    recruiter: { name: "Rahul Verma", email: "rahul.v@cloudbridge.com", phone: "+91 9988776655", linkedin: "linkedin.com/in/rahulverma-devops" },
  },
  {
    id: 3,
    title: "Data Engineer",
    company: "Analytix Corp",
    location: "Chennai, India (Onsite)",
    experience: "4-7 years",
    salary: "₹20-30 LPA",
    applicants: 62,
    daysPosted: 1,
    perks: ["Flexi Hours", "Health + Dental", "Team Retreats", "Conference Sponsorship"],
    description: "Build robust data pipelines and lakehouse architecture. Work with petabyte-scale data using Spark, Databricks, and dbt to power real-time analytics.",
    skills: ["Apache Spark", "Databricks", "dbt", "Snowflake", "Python"],
    recruiter: { name: "Divya Menon", email: "divya@analytixcorp.in", phone: "+91 9123456789", linkedin: "linkedin.com/in/divyamenon-data" },
  },
  {
    id: 4,
    title: "Backend Engineer – Java/Spring",
    company: "FinEdge Technologies",
    location: "Mumbai, India (Hybrid)",
    experience: "3-5 years",
    salary: "₹16-24 LPA",
    applicants: 89,
    daysPosted: 6,
    perks: ["ESOP", "Annual Hike", "WFH Days", "Lunch Allowance"],
    description: "Build high-performance microservices for our fintech platform processing 1M+ transactions daily. Strong focus on security, concurrency, and scalability.",
    skills: ["Java", "Spring Boot", "Kafka", "MySQL", "Redis"],
    recruiter: { name: "Amit Joshi", email: "amit.joshi@finedge.co", phone: "+91 9001122334", linkedin: "linkedin.com/in/amitjoshi-fintech" },
  },
  {
    id: 5,
    title: "Machine Learning Engineer",
    company: "AIVerse Labs",
    location: "Pune, India (Remote)",
    experience: "3-6 years",
    salary: "₹22-35 LPA",
    applicants: 28,
    daysPosted: 3,
    perks: ["Remote Work", "GPU Credits", "Research Time", "Conference Travel"],
    description: "Design and deploy production ML models for our recommendation and NLP systems. Collaborate with research scientists to bring state-of-the-art models to scale.",
    skills: ["Python", "PyTorch", "MLflow", "FastAPI", "GCP"],
    recruiter: { name: "Sneha Kulkarni", email: "sneha@aiverselabs.ai", phone: "+91 9765432100", linkedin: "linkedin.com/in/snehakulkarni-ml" },
  },
  {
    id: 6,
    title: "iOS Developer",
    company: "AppSprint Mobile",
    location: "Noida, India (Onsite)",
    experience: "3-5 years",
    salary: "₹14-20 LPA",
    applicants: 19,
    daysPosted: 5,
    perks: ["Device Allowance", "App Store Credits", "Team Events", "Health Cover"],
    description: "Craft delightful iOS experiences for our consumer apps with 2M+ downloads. Own the full feature lifecycle from design collaboration to App Store release.",
    skills: ["Swift", "SwiftUI", "Combine", "CoreData", "Xcode"],
    recruiter: { name: "Karan Mehta", email: "karan.m@appsprint.io", phone: "+91 9654321098", linkedin: "linkedin.com/in/karanmehta-ios" },
  },
];

const SAMPLE_JOBS_FRESHER = [
  {
    id: 101,
    title: "Junior Software Developer",
    company: "StartupNest Technologies",
    location: "Hyderabad, India (Hybrid)",
    experience: "0-1 years",
    salary: "₹4-6 LPA",
    applicants: 143,
    daysPosted: 1,
    perks: ["Mentorship Program", "Learning Budget", "Free Meals", "Fun Culture"],
    description: "A great opportunity for fresh graduates to kickstart their career. You'll work alongside experienced developers on real projects and grow rapidly in a supportive environment.",
    skills: ["JavaScript", "React/Angular", "Git", "REST APIs", "HTML/CSS"],
    recruiter: { name: "Lakshmi Nair", email: "lakshmi@startupnest.in", phone: "+91 9876012345", linkedin: "linkedin.com/in/lakshminair-recruiter" },
  },
  {
    id: 102,
    title: "Graduate Trainee – Software Engineering",
    company: "Infosys BPM",
    location: "Bangalore, India (Onsite)",
    experience: "0 years",
    salary: "₹3.6-4.5 LPA",
    applicants: 512,
    daysPosted: 3,
    perks: ["Structured Training", "PF & ESI", "Gym Facility", "Transport"],
    description: "Join our prestigious Graduate Trainee program with 6 months of intensive training in enterprise technologies. Placement in a project team based on performance and preference.",
    skills: ["Java / Python", "SQL", "OOPS Concepts", "Communication", "Problem Solving"],
    recruiter: { name: "Rajesh Kumar", email: "rajesh.k@infosysbpm.com", phone: "+91 9001234567", linkedin: "linkedin.com/in/rajeshkumar-infosys" },
  },
  {
    id: 103,
    title: "QA Automation Trainee",
    company: "TestPrime Labs",
    location: "Chennai, India (Remote)",
    experience: "0-1 years",
    salary: "₹3.5-5 LPA",
    applicants: 74,
    daysPosted: 2,
    perks: ["Work From Home", "Certification Sponsorship", "Flexible Hours", "Monthly Bonus"],
    description: "We're building the next generation of QA talent. If you love breaking things and thinking about edge cases, this is your role. Training provided on Selenium and Playwright.",
    skills: ["Selenium / Playwright", "Python", "JIRA", "Test Planning", "API Testing"],
    recruiter: { name: "Anjali Singh", email: "anjali@testprimelabs.com", phone: "+91 9998887776", linkedin: "linkedin.com/in/anjalisingh-qa" },
  },
  {
    id: 104,
    title: "Data Analyst – Entry Level",
    company: "InsightBox Analytics",
    location: "Mumbai, India (Hybrid)",
    experience: "0-2 years",
    salary: "₹5-8 LPA",
    applicants: 96,
    daysPosted: 4,
    perks: ["Health Insurance", "Annual Bonus", "WFH 2 days", "Snack Bar"],
    description: "Join our analytics team to help clients make data-driven decisions. You'll work with real datasets, build dashboards in Tableau/Power BI, and present insights to stakeholders.",
    skills: ["SQL", "Python / R", "Power BI / Tableau", "Excel", "Statistics"],
    recruiter: { name: "Vikram Das", email: "vikram@insightbox.co", phone: "+91 9112233445", linkedin: "linkedin.com/in/vikramdas-data" },
  },
  {
    id: 105,
    title: "Cloud Support Associate",
    company: "NimbusCloud India",
    location: "Hyderabad, India (Onsite)",
    experience: "0-1 years",
    salary: "₹4-5.5 LPA",
    applicants: 58,
    daysPosted: 5,
    perks: ["AWS Certification Training", "Night Shift Allowance", "PF", "Health Cover"],
    description: "Support enterprise clients on AWS infrastructure. Troubleshoot issues, manage tickets, and escalate to engineering. Great entry point into cloud careers with certification support.",
    skills: ["AWS Fundamentals", "Linux Basics", "Networking", "Ticketing Systems", "Communication"],
    recruiter: { name: "Meena Pillai", email: "meena.p@nimbuscloud.in", phone: "+91 9090909090", linkedin: "linkedin.com/in/meenapillai-cloud" },
  },
  {
    id: 106,
    title: "Frontend Developer Intern → Full Time",
    company: "PixelCraft Studios",
    location: "Pune, India (Remote)",
    experience: "0 years",
    salary: "₹2.5 LPA (intern) → ₹6 LPA (FTE)",
    applicants: 201,
    daysPosted: 0,
    perks: ["Convert to Full-Time", "Portfolio Projects", "Mentorship", "Swag Kit"],
    description: "6-month paid internship that converts to a full-time offer based on performance. Work on real client websites using React and modern CSS. Portfolio-building guaranteed.",
    skills: ["HTML/CSS", "React", "Figma", "Git", "JavaScript"],
    recruiter: { name: "Suresh Babu", email: "suresh@pixelcraft.design", phone: "+91 9345678901", linkedin: "linkedin.com/in/sureshbabu-pixelcraft" },
  },
];

function calcHireChance(applicants, daysPosted) {
  const base = Math.max(5, 95 - applicants * 0.8);
  const recencyBonus = Math.max(0, (7 - daysPosted) * 3);
  return Math.min(95, Math.round(base + recencyBonus));
}

function timeAgo(days) {
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
}

const styles = {
  app: { minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: SANS },
  header: { background: COLORS.surface, borderBottom: `1px solid ${COLORS.border}`, padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 },
  logo: { fontFamily: FONT, fontSize: 20, color: COLORS.accentGlow, letterSpacing: "-0.5px" },
  nav: { display: "flex", gap: 8 },
  navBtn: (active) => ({ background: active ? COLORS.accent : "transparent", color: active ? "#fff" : COLORS.muted, border: `1px solid ${active ? COLORS.accent : COLORS.border}`, borderRadius: 8, padding: "6px 14px", fontSize: 13, cursor: "pointer", fontFamily: SANS }),
  main: { maxWidth: 1100, margin: "0 auto", padding: "32px 20px" },
  heroCards: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 40 },
  slideCard: (color) => ({ background: `linear-gradient(135deg, ${color}22 0%, ${COLORS.card} 100%)`, border: `1px solid ${color}44`, borderRadius: 16, padding: 28, cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s", position: "relative", overflow: "hidden" }),
  badge: (color) => ({ display: "inline-flex", alignItems: "center", gap: 4, background: `${color}22`, color: color, border: `1px solid ${color}44`, borderRadius: 20, padding: "3px 10px", fontSize: 12, fontFamily: FONT }),
  sectionTitle: { fontSize: 22, fontWeight: 600, marginBottom: 20, color: COLORS.text },
  jobGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 },
  jobCard: { background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20, cursor: "pointer", transition: "border-color 0.2s, transform 0.2s" },
  chip: (color) => ({ display: "inline-block", background: `${color}18`, color: color, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontFamily: FONT, marginRight: 4, marginBottom: 4 }),
  btn: (color = COLORS.accent, outline = false) => ({ background: outline ? "transparent" : color, color: outline ? color : "#fff", border: `1px solid ${color}`, borderRadius: 8, padding: "8px 16px", fontSize: 13, cursor: "pointer", fontFamily: SANS }),
  modal: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 },
  modalBox: { background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 20, maxWidth: 700, width: "100%", maxHeight: "90vh", overflowY: "auto", padding: 32 },
  input: { width: "100%", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "10px 14px", color: COLORS.text, fontSize: 14, fontFamily: SANS, outline: "none", boxSizing: "border-box" },
  textarea: { width: "100%", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "10px 14px", color: COLORS.text, fontSize: 14, fontFamily: SANS, outline: "none", minHeight: 120, resize: "vertical", boxSizing: "border-box" },
  trackerCard: { background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20, marginBottom: 12 },
  statBox: { background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 16, textAlign: "center" },
};

// ─── AI Cold Email Generator ────────────────────────────────────────────────
function ColdEmailModal({ job, onClose }) {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [yourName, setYourName] = useState("");
  const [yourRole, setYourRole] = useState("");
  const [highlight, setHighlight] = useState("");

  async function generateEmail() {
    if (!yourName.trim()) return alert("Please enter your name.");
    setLoading(true);
    setEmail("");
    try {
      const prompt = `Generate a professional cold email to a recruiter for the following job. Make it concise, compelling, and personalized.

Job Title: ${job.title}
Company: ${job.company}
Job Description: ${job.description}
Required Skills: ${job.skills.join(", ")}
Salary: ${job.salary}

Applicant Name: ${yourName}
Applicant's Current Role/Background: ${yourRole || "Software professional"}
Key Highlight to Emphasize: ${highlight || "Strong technical skills and passion for the role"}
Recruiter Name: ${job.recruiter.name}

Write only the email body (Subject + Body). Format: Start with "Subject: ..." then a blank line, then the email body. Keep it under 200 words. Sound human, not robotic. End with a clear call-to-action.`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json","x-api-key": import.meta.env.VITE_API_KEY,"anthropic-version": "2023-06-01",
		   "anthropic-dangerous-direct-browser-access": "true"},
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 600,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      setEmail(data.content?.map(b => b.text || "").join("") || "Failed to generate email.");
    } catch (e) {
      setEmail("Error generating email. Please try again.");
    }
    setLoading(false);
  }

  return (
    <div style={styles.modal} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={styles.modalBox}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 20, color: COLORS.accentGlow }}>✉ Generate Cold Email</h2>
          <button onClick={onClose} style={{ ...styles.btn(COLORS.muted, true), padding: "4px 12px" }}>✕ Close</button>
        </div>
        <div style={{ background: COLORS.card, borderRadius: 10, padding: 16, marginBottom: 20, border: `1px solid ${COLORS.border}` }}>
          <p style={{ margin: 0, fontSize: 13, color: COLORS.muted }}>Generating for:</p>
          <p style={{ margin: "4px 0 0", fontWeight: 600 }}>{job.title} @ {job.company}</p>
          <p style={{ margin: "2px 0 0", fontSize: 13, color: COLORS.muted }}>To: {job.recruiter.name} ({job.recruiter.email})</p>
        </div>
        <div style={{ display: "grid", gap: 12, marginBottom: 16 }}>
          <div>
            <label style={{ fontSize: 12, color: COLORS.muted, display: "block", marginBottom: 4 }}>YOUR NAME *</label>
            <input style={styles.input} placeholder="e.g., Ravi Kumar" value={yourName} onChange={e => setYourName(e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: COLORS.muted, display: "block", marginBottom: 4 }}>YOUR BACKGROUND / CURRENT ROLE</label>
            <input style={styles.input} placeholder="e.g., 4 years exp in Full Stack (React + Node)" value={yourRole} onChange={e => setYourRole(e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: COLORS.muted, display: "block", marginBottom: 4 }}>KEY HIGHLIGHT TO EMPHASIZE</label>
            <input style={styles.input} placeholder="e.g., Led a team that reduced API latency by 40%" value={highlight} onChange={e => setHighlight(e.target.value)} />
          </div>
        </div>
        <button onClick={generateEmail} disabled={loading} style={{ ...styles.btn(COLORS.accent), width: "100%", padding: "12px", fontSize: 15, marginBottom: 20, opacity: loading ? 0.7 : 1 }}>
          {loading ? "⏳ Generating..." : "✦ Generate Email with AI"}
        </button>
        {email && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <label style={{ fontSize: 12, color: COLORS.muted }}>GENERATED EMAIL</label>
              <button onClick={() => navigator.clipboard?.writeText(email)} style={{ ...styles.btn(COLORS.green, true), padding: "4px 10px", fontSize: 12 }}>Copy</button>
            </div>
            <textarea style={{ ...styles.textarea, minHeight: 200, fontSize: 13, color: COLORS.text }} value={email} onChange={e => setEmail(e.target.value)} />
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Job Detail Modal ────────────────────────────────────────────────────────
function JobDetailModal({ job, onClose, onApply, onEmail, applied }) {
  const chance = calcHireChance(job.applicants, job.daysPosted);
  const chanceColor = chance > 60 ? COLORS.green : chance > 35 ? COLORS.gold : COLORS.red;

  return (
    <div style={styles.modal} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={styles.modalBox}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 22 }}>{job.title}</h2>
            <p style={{ margin: "4px 0 0", color: COLORS.muted, fontSize: 14 }}>{job.company} · {job.location}</p>
          </div>
          <button onClick={onClose} style={{ ...styles.btn(COLORS.muted, true), padding: "4px 12px", alignSelf: "flex-start" }}>✕</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
          {[
            { label: "Applicants", value: job.applicants, color: COLORS.text },
            { label: "Posted", value: timeAgo(job.daysPosted), color: COLORS.text },
            { label: "Hire Chance", value: `${chance}%`, color: chanceColor },
            { label: "Salary", value: job.salary, color: COLORS.green },
          ].map(s => (
            <div key={s.label} style={styles.statBox}>
              <p style={{ margin: "0 0 4px", fontSize: 11, color: COLORS.muted, fontFamily: FONT }}>{s.label}</p>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 6, fontFamily: FONT }}>JOB DESCRIPTION</p>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: "#CBD5E1" }}>{job.description}</p>
        </div>

        <div style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 8, fontFamily: FONT }}>REQUIRED SKILLS</p>
          <div>{job.skills.map(s => <span key={s} style={styles.chip(COLORS.accent)}>{s}</span>)}</div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 8, fontFamily: FONT }}>PERKS & BENEFITS</p>
          <div>{job.perks.map(p => <span key={p} style={styles.chip(COLORS.green)}>{p}</span>)}</div>
        </div>

        <div style={{ background: COLORS.bg, borderRadius: 12, padding: 16, marginBottom: 24, border: `1px solid ${COLORS.border}` }}>
          <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 10, fontFamily: FONT }}>RECRUITER CONTACT</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: `${COLORS.accent}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 600, color: COLORS.accentGlow }}>
              {job.recruiter.name[0]}
            </div>
            <div>
              <p style={{ margin: 0, fontWeight: 600, fontSize: 15 }}>{job.recruiter.name}</p>
              <p style={{ margin: "2px 0 0", fontSize: 12, color: COLORS.muted }}>Talent Acquisition · {job.company}</p>
            </div>
          </div>
          <div style={{ display: "grid", gap: 6 }}>
            <p style={{ margin: 0, fontSize: 13 }}>📧 <a href={`mailto:${job.recruiter.email}`} style={{ color: COLORS.accentGlow }}>{job.recruiter.email}</a></p>
            <p style={{ margin: 0, fontSize: 13 }}>📞 <span style={{ color: COLORS.text }}>{job.recruiter.phone}</span></p>
            <p style={{ margin: 0, fontSize: 13 }}>🔗 <a href={`https://${job.recruiter.linkedin}`} target="_blank" rel="noreferrer" style={{ color: COLORS.purple }}>{job.recruiter.linkedin}</a></p>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={() => { onApply(job); onClose(); }} style={{ ...styles.btn(applied ? COLORS.green : COLORS.accent), flex: 1, padding: "12px" }}>
            {applied ? "✓ Applied" : "Apply & Track"}
          </button>
          <button onClick={() => onEmail(job)} style={{ ...styles.btn(COLORS.purple, true), flex: 1, padding: "12px" }}>
            ✉ Generate Cold Email
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── AI Feature Generator ────────────────────────────────────────────────────
function AIStudioPage({ onFeatureRequest }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  async function handleGenerate() {
    if (!prompt.trim()) return;
    setLoading(true);
    setResponse("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": import.meta.env.VITE_API_KEY,"anthropic-version": "2023-06-01",
		   "anthropic-dangerous-direct-browser-access": "true" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are an assistant for a job portal app. The user wants to add a new feature or modify the portal. Provide a clear, friendly response about how this feature could work and what it would look like. Be concise and actionable. User request: "${prompt}"`
          }],
        }),
      });
      const data = await res.json();
      setResponse(data.content?.map(b => b.text || "").join("") || "No response.");
    } catch {
      setResponse("Error connecting to AI. Please try again.");
    }
    setLoading(false);
  }

  const suggestions = [
    "Add job alerts via email",
    "Add a resume score checker",
    "Show company reviews integration",
    "Add a salary comparison tool",
    "Create a mock interview prep section",
    "Add interview question bank per job",
  ];

  return (
    <div>
      <h2 style={styles.sectionTitle}>✦ AI Studio – Modify Your Portal</h2>
      <p style={{ color: COLORS.muted, marginBottom: 24, fontSize: 14 }}>Describe a new feature or change you want in this portal. The AI will design it for you.</p>

      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(3, 1fr)", marginBottom: 24 }}>
        {suggestions.map(s => (
          <button key={s} onClick={() => setPrompt(s)} style={{ ...styles.btn(COLORS.purple, true), textAlign: "left", padding: "10px 14px", fontSize: 13 }}>{s}</button>
        ))}
      </div>

      <textarea
        style={{ ...styles.textarea, minHeight: 100, marginBottom: 12 }}
        placeholder="E.g. 'Add a Kanban board to track jobs by stage: Applied → Interview → Offer → Rejected'"
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
      />
      <button onClick={handleGenerate} disabled={loading} style={{ ...styles.btn(COLORS.accent), padding: "12px 24px", fontSize: 15, width: "100%", marginBottom: 24, opacity: loading ? 0.7 : 1 }}>
        {loading ? "⏳ Designing feature..." : "✦ Design This Feature with AI"}
      </button>

      {response && (
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.purple}44`, borderRadius: 14, padding: 24 }}>
          <p style={{ margin: "0 0 12px", fontSize: 12, color: COLORS.purple, fontFamily: FONT }}>AI FEATURE DESIGN</p>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.8, color: "#CBD5E1", whiteSpace: "pre-wrap" }}>{response}</p>
        </div>
      )}
    </div>
  );
}

// ─── Job Tracker ─────────────────────────────────────────────────────────────
function TrackerPage({ applications }) {
  const totalApplied = applications.length;
  const today = Date.now();

  const statusColors = { applied: COLORS.accent, interviewing: COLORS.gold, offered: COLORS.green, rejected: COLORS.red };

  return (
    <div>
      <h2 style={styles.sectionTitle}>📊 Application Tracker</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
        {[
          { label: "Total Applied", value: totalApplied, color: COLORS.accent },
          { label: "This Week", value: applications.filter(a => (today - a.appliedAt) < 7 * 86400000).length, color: COLORS.purple },
          { label: "Active", value: applications.filter(a => a.status !== "rejected").length, color: COLORS.green },
          { label: "Avg Days Active", value: totalApplied > 0 ? Math.round(applications.reduce((acc, a) => acc + Math.floor((today - a.appliedAt) / 86400000), 0) / totalApplied) : 0, color: COLORS.gold },
        ].map(s => (
          <div key={s.label} style={styles.statBox}>
            <p style={{ margin: "0 0 6px", fontSize: 12, color: COLORS.muted, fontFamily: FONT }}>{s.label}</p>
            <p style={{ margin: 0, fontSize: 28, fontWeight: 700, color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {applications.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: COLORS.muted }}>
          <p style={{ fontSize: 40 }}>📭</p>
          <p>No applications yet. Browse jobs and click "Apply & Track"!</p>
        </div>
      ) : (
        <div>
          {applications.map((app, i) => {
            const daysAgo = Math.floor((today - app.appliedAt) / 86400000);
            return (
              <div key={i} style={styles.trackerCard}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <p style={{ margin: "0 0 4px", fontWeight: 600, fontSize: 16 }}>{app.title}</p>
                    <p style={{ margin: 0, fontSize: 13, color: COLORS.muted }}>{app.company} · {app.location}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={styles.badge(statusColors[app.status] || COLORS.accent)}>{app.status}</span>
                    <p style={{ margin: "6px 0 0", fontSize: 12, color: COLORS.muted }}>Applied {daysAgo === 0 ? "today" : `${daysAgo}d ago`}</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                  {app.skills.slice(0, 4).map(s => <span key={s} style={styles.chip(COLORS.muted)}>{s}</span>)}
                  <span style={{ ...styles.chip(COLORS.green), marginLeft: "auto" }}>{app.salary}</span>
                </div>
                <div style={{ marginTop: 12, background: COLORS.bg, borderRadius: 6, height: 4, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${Math.min(100, daysAgo * 5)}%`, background: daysAgo > 14 ? COLORS.red : daysAgo > 7 ? COLORS.gold : COLORS.green, borderRadius: 6, transition: "width 0.5s" }} />
                </div>
                <p style={{ margin: "4px 0 0", fontSize: 11, color: COLORS.muted }}>{daysAgo <= 7 ? "Fresh application" : daysAgo <= 14 ? "Follow up recommended" : "Consider reaching out again"}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Jobs List Page ──────────────────────────────────────────────────────────
function JobsPage({ jobs, title, applications, onApply, onEmail }) {
  const [selectedJob, setSelectedJob] = useState(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recent");

  const appliedIds = new Set(applications.map(a => a.id));

  const filtered = jobs
    .filter(j => j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase()) || j.skills.some(s => s.toLowerCase().includes(search.toLowerCase())))
    .sort((a, b) => {
      if (sortBy === "recent") return a.daysPosted - b.daysPosted;
      if (sortBy === "salary") return b.salary.localeCompare(a.salary);
      if (sortBy === "chance") return calcHireChance(b.applicants, b.daysPosted) - calcHireChance(a.applicants, a.daysPosted);
      return a.applicants - b.applicants;
    });

  return (
    <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <input style={{ ...styles.input, flex: 1, minWidth: 200 }} placeholder="🔍 Search by title, company, skill..." value={search} onChange={e => setSearch(e.target.value)} />
        <select style={{ ...styles.input, width: "auto", cursor: "pointer" }} value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="recent">Sort: Most Recent</option>
          <option value="chance">Sort: Best Chance</option>
          <option value="applicants">Sort: Fewest Applicants</option>
          <option value="salary">Sort: Salary</option>
        </select>
      </div>

      <h2 style={styles.sectionTitle}>{title} <span style={{ fontSize: 14, color: COLORS.muted, fontWeight: 400 }}>({filtered.length} jobs)</span></h2>

      <div style={styles.jobGrid}>
        {filtered.map(job => {
          const chance = calcHireChance(job.applicants, job.daysPosted);
          const chanceColor = chance > 60 ? COLORS.green : chance > 35 ? COLORS.gold : COLORS.red;
          return (
            <div key={job.id} style={styles.jobCard} onClick={() => setSelectedJob(job)}
              onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.accent; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "translateY(0)"; }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <div>
                  <p style={{ margin: "0 0 2px", fontWeight: 600, fontSize: 15 }}>{job.title}</p>
                  <p style={{ margin: 0, fontSize: 13, color: COLORS.muted }}>{job.company}</p>
                </div>
                {appliedIds.has(job.id) && <span style={styles.badge(COLORS.green)}>Applied</span>}
              </div>
              <p style={{ fontSize: 13, color: COLORS.muted, margin: "0 0 12px" }}>📍 {job.location}</p>
              <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
                <span style={styles.badge(COLORS.green)}>{job.salary}</span>
                <span style={styles.badge(COLORS.purple)}>{job.experience}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: COLORS.muted, borderTop: `1px solid ${COLORS.border}`, paddingTop: 12 }}>
                <span>👥 {job.applicants} applied</span>
                <span>🕐 {timeAgo(job.daysPosted)}</span>
                <span style={{ color: chanceColor, fontWeight: 600 }}>🎯 {chance}% chance</span>
              </div>
              <div style={{ marginTop: 10 }}>{job.skills.slice(0, 3).map(s => <span key={s} style={styles.chip(COLORS.accent)}>{s}</span>)}{job.skills.length > 3 && <span style={styles.chip(COLORS.muted)}>+{job.skills.length - 3}</span>}</div>
            </div>
          );
        })}
      </div>

      {selectedJob && (
        <JobDetailModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onApply={(j) => onApply(j)}
          onEmail={(j) => { setSelectedJob(null); onEmail(j); }}
          applied={appliedIds.has(selectedJob.id)}
        />
      )}
    </div>
  );
}

// ─── Home / Landing ──────────────────────────────────────────────────────────
function HomePage({ setPage }) {
  return (
    <div>
      <div style={{ textAlign: "center", padding: "40px 0 48px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: `${COLORS.accent}22`, border: `1px solid ${COLORS.accent}44`, borderRadius: 20, padding: "6px 16px", marginBottom: 20 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.green, display: "inline-block" }} />
          <span style={{ fontSize: 13, color: COLORS.accentGlow }}>Live · Updated daily from recruiters</span>
        </div>
        <h1 style={{ fontSize: 42, fontWeight: 700, margin: "0 0 12px", lineHeight: 1.2 }}>Your IT Career<br /><span style={{ color: COLORS.accentGlow }}>Command Center</span></h1>
        <p style={{ color: COLORS.muted, fontSize: 16, maxWidth: 500, margin: "0 auto 32px" }}>Browse curated IT jobs, track applications, generate cold emails with AI, and customize your portal — all in one place.</p>
      </div>

      <div style={styles.heroCards}>
        <div style={styles.slideCard(COLORS.accent)}
          onClick={() => setPage("experienced")}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${COLORS.accent}33`; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>💼</div>
          <h3 style={{ margin: "0 0 8px", fontSize: 22, color: COLORS.accentGlow }}>3+ Years Experience</h3>
          <p style={{ margin: "0 0 16px", color: COLORS.muted, fontSize: 14 }}>Senior roles, team leads, architects. High salaries, ESOP, leadership opportunities.</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Senior Dev", "DevOps", "ML Engineer", "Data Engineer"].map(t => <span key={t} style={styles.badge(COLORS.accent)}>{t}</span>)}
          </div>
          <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 6, color: COLORS.accentGlow, fontSize: 14, fontWeight: 600 }}>
            Browse {SAMPLE_JOBS_EXPERIENCED.length} Jobs →
          </div>
        </div>

        <div style={styles.slideCard(COLORS.green)}
          onClick={() => setPage("fresher")}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${COLORS.green}33`; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🚀</div>
          <h3 style={{ margin: "0 0 8px", fontSize: 22, color: COLORS.green }}>Fresh Graduate / 0 Years</h3>
          <p style={{ margin: "0 0 16px", color: COLORS.muted, fontSize: 14 }}>Entry-level, trainee programs, internship-to-FTE conversions. Start your IT journey.</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Junior Dev", "QA Trainee", "Data Analyst", "Cloud Support"].map(t => <span key={t} style={styles.badge(COLORS.green)}>{t}</span>)}
          </div>
          <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 6, color: COLORS.green, fontSize: 14, fontWeight: 600 }}>
            Browse {SAMPLE_JOBS_FRESHER.length} Jobs →
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 8 }}>
        {[
          { icon: "🎯", title: "Hire Chance Score", desc: "Each job shows your estimated chance based on applicants and recency." },
          { icon: "✉", title: "AI Cold Email", desc: "Generate personalized recruiter emails with one click using AI." },
          { icon: "📊", title: "Application Tracker", desc: "Track every job you apply to with days elapsed and follow-up reminders." },
        ].map(f => (
          <div key={f.title} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
            <p style={{ fontSize: 28, margin: "0 0 8px" }}>{f.icon}</p>
            <p style={{ margin: "0 0 6px", fontWeight: 600 }}>{f.title}</p>
            <p style={{ margin: 0, fontSize: 13, color: COLORS.muted }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [applications, setApplications] = useState([]);
  const [emailJob, setEmailJob] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get("job_applications");
        if (r) setApplications(JSON.parse(r.value));
      } catch {}
    })();
  }, []);

  async function handleApply(job) {
    setApplications(prev => {
      if (prev.find(a => a.id === job.id)) return prev;
      const updated = [...prev, { ...job, appliedAt: Date.now(), status: "applied" }];
      window.storage.set("job_applications", JSON.stringify(updated)).catch(() => {});
      return updated;
    });
  }

  const navItems = [
    { key: "home", label: "🏠 Home" },
    { key: "experienced", label: "💼 3+ Years" },
    { key: "fresher", label: "🚀 Freshers" },
    { key: "tracker", label: `📊 Tracker${applications.length > 0 ? ` (${applications.length})` : ""}` },
    { key: "studio", label: "✦ AI Studio" },
  ];

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={styles.logo}>⟨ JobPortal /⟩</span>
        </div>
        <nav style={styles.nav}>
          {navItems.map(n => (
            <button key={n.key} style={styles.navBtn(page === n.key)} onClick={() => setPage(n.key)}>{n.label}</button>
          ))}
        </nav>
      </header>

      <main style={styles.main}>
        {page === "home" && <HomePage setPage={setPage} />}
        {page === "experienced" && <JobsPage jobs={SAMPLE_JOBS_EXPERIENCED} title="Senior IT Roles (3+ Years)" applications={applications} onApply={handleApply} onEmail={setEmailJob} />}
        {page === "fresher" && <JobsPage jobs={SAMPLE_JOBS_FRESHER} title="Fresher & Entry-Level IT Jobs" applications={applications} onApply={handleApply} onEmail={setEmailJob} />}
        {page === "tracker" && <TrackerPage applications={applications} />}
        {page === "studio" && <AIStudioPage />}
      </main>

      {emailJob && <ColdEmailModal job={emailJob} onClose={() => setEmailJob(null)} />}
    </div>
  );
}
