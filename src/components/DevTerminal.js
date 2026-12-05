import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { trackEvent } from "../utils/analytics";
import { soundFX } from "../utils/soundEffects";

const COMMAND_OUTPUTS = {
  help: [
    "Available commands:",
    "  whoami       — Developer profile & current role",
    "  experience   — Work history (Spalon Pro & Freelance)",
    "  skills       — Core frontend & UI/UX tech stack",
    "  projects     — Featured live React applications",
    "  education    — Academic degrees & certifications",
    "  contact      — Direct email, phone & WhatsApp",
    "  resume       — Open interactive resume viewer",
    "  clear        — Clear terminal history",
  ],
  whoami: [
    "Pratham Panchal — Frontend Developer & React Specialist",
    "Location : Nikol, Ahmedabad, Gujarat, India",
    "Current  : Frontend Developer @ Spalon Pro (Live SaaS)",
    "Education: Bachelor's Degree (Pursuing · Gandhinagar University)",
  ],
  experience: [
    "1. Frontend Developer @ Spalon Pro (IT Company · Live SaaS)",
    "   → Responsive UI, React.js, Tailwind CSS, mobile layouts",
    "2. Freelance Frontend Developer & React Specialist (2023—Present)",
    "   → Kanha Construction & Interior Studio + Admin CMS Portal",
  ],
  skills: [
    "Core     : React 19, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS",
    "Platform : WordPress, Bootstrap 5, Web Audio API, REST APIs",
    "Quality  : Core Web Vitals, Technical SEO, Schema.org, GA4/GTM",
  ],
  projects: [
    "• SpalonPro — Live Salon SaaS Frontend",
    "• Kanha Construction & Interior + Restricted Admin CMS",
    "• TaskMaster Pro Productivity Suite",
    "• Spotify Bollywood Web Audio Synthesizer",
    "• ClothWare Barcode Inventory System",
    "Tip: Visit /projects to launch all 9 live in-browser demos.",
  ],
  education: [
    "• Bachelor's Degree — Gandhinagar University (Expected 2028)",
    "• Diploma in Computer Engineering — Completed",
  ],
  contact: [
    "Email    : prathampanchal1515@gmail.com",
    "WhatsApp : +91 9638561264",
    "GitHub   : github.com/PrathamPanchal26",
    "Status   : Open to Frontend Roles & Freelance Projects",
  ],
};

const QUICK_COMMANDS = ["whoami", "experience", "skills", "projects", "contact", "resume"];

export default function DevTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      cmd: "whoami",
      lines: COMMAND_OUTPUTS.whoami,
    },
  ]);
  const outputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    soundFX.playClick();
    trackEvent("terminal_command", { command: cmd });

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    if (cmd === "resume") {
      window.dispatchEvent(new CustomEvent("open-resume-modal"));
      setHistory((prev) => [
        ...prev,
        { cmd, lines: ["Opening Pratham Panchal's interactive Resume Modal..."] },
      ]);
      return;
    }

    if (cmd === "open projects") {
      navigate("/projects");
      return;
    }

    const lines = COMMAND_OUTPUTS[cmd] || [
      `Command not found: '${cmd}'. Type 'help' to see available commands.`,
    ];

    setHistory((prev) => [...prev, { cmd, lines }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  return (
    <section className="dev-terminal-section" aria-label="Interactive Developer Terminal">
      <div className="section-header-compact">
        <span className="section-tag-sm">Interactive CLI</span>
        <h3>Developer Command Playground</h3>
        <p>Run quick commands or click a preset below to inspect Pratham’s stack, experience, and contact info.</p>
      </div>

      <div className="dev-terminal-window bento-glass-surface">
        <div className="dev-terminal-bar">
          <div className="dev-terminal-dots" aria-hidden="true">
            <span className="dot-red"></span>
            <span className="dot-yellow"></span>
            <span className="dot-green"></span>
          </div>
          <span className="dev-terminal-title">pratham@ahmedabad:~/portfolio — zsh</span>
          <div className="dev-terminal-chips">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                className="terminal-chip-btn"
                onClick={() => executeCommand(cmd)}
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        <div className="dev-terminal-body" ref={outputRef}>
          {history.length === 0 ? (
            <div className="terminal-line muted">Terminal cleared. Type 'help' or click a command above.</div>
          ) : (
            history.map((entry, idx) => (
              <div key={idx} className="terminal-entry">
                <div className="terminal-prompt-line">
                  <span className="terminal-prompt-symbol">➜</span>
                  <span className="terminal-prompt-path">~/portfolio</span>
                  <span className="terminal-prompt-cmd">{entry.cmd}</span>
                </div>
                {entry.lines.map((line, i) => (
                  <div key={i} className="terminal-output-line">
                    {line}
                  </div>
                ))}
              </div>
            ))
          )}
        </div>

        <form className="dev-terminal-input-row" onSubmit={handleSubmit}>
          <span className="terminal-prompt-symbol" aria-hidden="true">➜</span>
          <input
            type="text"
            className="dev-terminal-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (help, whoami, experience, skills, projects, resume, clear)..."
            aria-label="Developer terminal command input"
          />
          <button type="submit" className="terminal-run-btn">
            Run ↵
          </button>
        </form>
      </div>
    </section>
  );
}
