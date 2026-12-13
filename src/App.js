import React, { useMemo, useState } from "react";
import "./App.css";

const faqEntries = [
  {
    q: "How do I access my exam portal?",
    a: "Select your department, enter your student credentials, and use the portal login button to access your exam dashboard.",
  },
  {
    q: "What if I forget my password?",
    a: "Use the recover account option from the login screen or contact the support desk for an identity verification reset.",
  },
  {
    q: "Can I switch between student and faculty login?",
    a: "Yes. You can toggle between the student portal and faculty/teacher login screens from the top selector in the portal header.",
  },
  {
    q: "How are quiz results displayed?",
    a: "After submission, the system shows your score, percentage, and a summary card with your performance for that quiz attempt.",
  },
  {
    q: "Are there demo credentials available?",
    a: "Yes. The form includes demo credentials for testing the portal flow quickly without needing a real account.",
  },
  {
    q: "Can I use this portal on mobile?",
    a: "Yes, the layout is responsive and works well on desktop, tablet, and mobile screens.",
  },
  {
    q: "How many departments are supported?",
    a: "The portal supports multiple departments including AIDS, Cyber Security, CSE, ECE, ME, and IT.",
  },
  {
    q: "What happens after I submit a quiz?",
    a: "You receive an instant result summary with correct answers and a final performance percentage.",
  },
];

const demoUsers = [
  { id: "student01", name: "Aarav Kumar", username: "aarav", password: "aarav123", role: "student" },
  { id: "student02", name: "Meera Nair", username: "meera", password: "meera123", role: "student" },
  { id: "student03", name: "Rohit Sharma", username: "rohit", password: "rohit123", role: "student" },
  { id: "student04", name: "Diya Menon", username: "diya", password: "diya123", role: "student" },
  { id: "faculty01", name: "Dr. S. Reddy", username: "faculty1", password: "faculty123", role: "faculty" },
  { id: "faculty02", name: "Prof. K. Singh", username: "faculty2", password: "faculty123", role: "faculty" },
];

function PortalLogo() {
  return (
    <div className="portal-logo" aria-label="Quiz portal logo">
      <div className="portal-logo-inner">
        <span className="portal-logo-small">QUIZ</span>
      </div>
    </div>
  );
}

function App() {
  const [loginType, setLoginType] = useState("student");
  const [showFaq, setShowFaq] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [formData, setFormData] = useState({
    department: "AIDS - Artificial Intelligence & Data Science",
    name: "Aarav Kumar",
    roll: "CYBER_87",
    password: "••••••••",
  });

  const title = useMemo(
    () =>
      loginType === "student"
        ? "Student Portal Login"
        : "Faculty / Teacher Login",
    [loginType]
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleLogin(event) {
    event.preventDefault();
    const user = demoUsers.find(
      (account) =>
        account.role === loginType &&
        account.name.toLowerCase() === formData.name.trim().toLowerCase()
    );

    if (user) {
      alert(
        loginType === "student"
          ? `Welcome ${user.name}! Student portal access granted.`
          : `Welcome ${user.name}! Faculty portal access granted.`
      );
    } else {
      alert(
        loginType === "student"
          ? `Student login submitted for ${formData.name}`
          : `Faculty login submitted for ${formData.name}`
      );
    }
  }

  return (
    <div className="portal-shell">
      <div className="portal-card">
        <PortalLogo />

        <h1 className="portal-title">Quiz Portal</h1>
        <p className="portal-subtitle">
          Department Security Portal • Select Department &amp; Enter Credentials
        </p>

        <div className="portal-toggle-wrap">
          <button
            type="button"
            className={loginType === "student" ? "portal-toggle active" : "portal-toggle"}
            onClick={() => setLoginType("student")}
          >
            <span className="toggle-icon">◔</span>
            Student Portal Login
            {loginType === "student" && <span className="toggle-badge">Active</span>}
          </button>

          <button
            type="button"
            className={loginType === "faculty" ? "portal-toggle active" : "portal-toggle"}
            onClick={() => setLoginType("faculty")}
          >
            <span className="toggle-icon">◌</span>
            Faculty / Teacher Login
          </button>
        </div>

        {!showFaq ? (
          <form className="portal-form" onSubmit={handleLogin}>
            <div className="form-header-row">
              <div className="form-header-left">
                <span className="form-icon">◌</span>
                <span>{title}</span>
              </div>
              <button type="button" className="demo-button" onClick={() => setShowFaq(true)}>
                FAQ
              </button>
            </div>

            <div className="field-group">
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="field-input"
              >
                <option>AIDS - Artificial Intelligence &amp; Data Science</option>
                <option>CYBERSECURITY - Cyber Security</option>
                <option>CSE - Computer Science &amp; Engineering</option>
                <option>ECE - Electronics &amp; Communication</option>
                <option>ME - Mechanical Engineering</option>
                <option>IT - Information Technology</option>
              </select>
            </div>

            <div className="field-group">
              <label className="field-label">Student Full Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="field-input"
                placeholder="e.g. Aarav Kumar"
              />
            </div>

            <div className="field-group">
              <label className="field-label">Student Roll No (CSE_XX):</label>
              <input
                type="text"
                name="roll"
                value={formData.roll}
                onChange={handleChange}
                className="field-input"
                placeholder="CYBER_87"
              />
              <small className="field-help">Format: CSE_ (e.g. CSE_56)</small>
            </div>

            <div className="field-group">
              <label className="field-label">Password:</label>
              <div className="password-box">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="field-input password-input"
                  placeholder="••••••••"
                />
                <span className="password-eye">◉</span>
              </div>
            </div>

            <button type="submit" className="login-button">
              {loginType === "student" ? "Student Login" : "Teacher Login"}
            </button>
          </form>
        ) : (
          <div className="faq-panel">
            <div className="faq-header-row">
              <h2>Frequently Asked Questions</h2>
              <button type="button" className="back-button" onClick={() => setShowFaq(false)}>
                Back to Login
              </button>
            </div>

            <div className="faq-list">
              {faqEntries.map((entry, index) => (
                <div key={entry.q} className={openFaqIndex === index ? "faq-item open" : "faq-item"}>
                  <button type="button" className="faq-question" onClick={() => setOpenFaqIndex(index === openFaqIndex ? -1 : index)}>
                    <span>{entry.q}</span>
                    <span className="faq-plus">{openFaqIndex === index ? "−" : "+"}</span>
                  </button>
                  {openFaqIndex === index && <div className="faq-answer">{entry.a}</div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
