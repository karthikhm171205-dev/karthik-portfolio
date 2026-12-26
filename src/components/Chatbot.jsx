import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

const KB = [
  { patterns: ["who are you", "who is karthik", "tell me about yourself", "introduce yourself", "about you", "about karthik"], response: "Hi! I'm Karthik H M - a third-year CSE student specialising in AI & ML and a Full-Stack Developer from Karnataka, India. I build modern web apps and love exploring AI/ML!" },
  { patterns: ["email", "contact", "reach", "mail", "message"], response: "You can reach Karthik at:\n karthikhm171205@gmail.com\nFeel free to drop a message anytime!" },
  { patterns: ["github", "code", "repository", "repo", "source"], response: "Karthik's GitHub: github.com/karthikhm171205-dev\nAll his projects are there — JEE Prep CBT, CareBridge, Accessible Civic Portal, InkFlow Blog Platform, Student Academic Tracking System, E-Commerce App, Task Manager, and this portfolio!" },
  { patterns: ["location", "where", "city", "state", "country", "india", "karnataka"], response: "Karthik is based in Karnataka, India." },
  { patterns: ["college", "university", "education", "study", "studying", "degree", "institute", "institution", "school", "ajiet", "bel"], response: "Karthik is pursuing B.E. in CSE (AI & ML) at AJ Institute of Engineering and Technology, Karnataka. He completed Pre-University (PUC) from BEL Composite PU College with 80.66%." },
  { patterns: ["cgpa", "gpa", "marks", "score", "grade", "percentage", "result", "academic performance"], response: "Karthik has a CGPA of 7.52 / 10 in his B.E. (CSE - AIML) at AJ Institute of Engineering and Technology, and scored 80.66% in PUC." },
  { patterns: ["year", "semester", "third year", "3rd year", "graduation"], response: "Karthik is a 3rd Year B.E. CSE (AI & ML) student at AJ Institute of Engineering and Technology." },
  { patterns: ["skills", "technologies", "tech stack", "tools", "know", "languages", "programming"], response: "Karthik's tech stack:\nFrontend: React.js, HTML5, CSS3, JavaScript, TypeScript\nBackend: Node.js, Express.js\nDatabase: MongoDB, MySQL\nAI/ML: Python, NumPy, Pandas, Matplotlib, Scikit-learn\nTools: Git, GitHub, Postman, VS Code, Render, Vercel" },
  { patterns: ["frontend", "react", "html", "css", "javascript", "typescript", "ui"], response: "On the frontend, Karthik works with React.js, HTML5, CSS3, JavaScript, and TypeScript - building responsive, modern UIs with great user experience." },
  { patterns: ["backend", "node", "express", "server", "api", "rest"], response: "Karthik builds backend systems with Node.js and Express.js - REST APIs, JWT authentication, role-based authorization, and MongoDB CRUD operations." },
  { patterns: ["database", "mongodb", "mysql", "db", "data"], response: "Karthik is experienced with MongoDB (including MongoDB Atlas cloud) and MySQL for database design and management." },
  { patterns: ["machine learning", "ml", "ai", "artificial intelligence", "python", "numpy", "pandas", "scikit", "data science"], response: "Karthik specialises in AI & ML. His toolkit:\nPython, NumPy, Pandas, Matplotlib, Scikit-learn.\nHe works on data analysis and ML model development as part of his AIML specialisation." },
  { patterns: ["projects", "what have you built", "what did you build", "portfolio projects", "work", "built"], response: "Karthik has built 8 deployed projects:\n1. JEE Prep CBT - Next.js + MongoDB (jee-prep-eight.vercel.app)\n2. CareBridge - Rural Hospital Portal (carebridge-chi-six.vercel.app)\n3. Accessible Civic Service Portal - WCAG 2.2 (reverse-engineering-sable.vercel.app)\n4. InkFlow Blog Platform - React + Flask (blog-platform-psi-seven.vercel.app)\n5. Student Academic Tracking System - React + Supabase\n6. E-Commerce Web App - MERN\n7. Task Management App - MERN + JWT\n8. Personal Portfolio - React + Vite\n\nAsk me about any specific project!" },
  { patterns: ["jee", "cbt", "pyq", "mock test"], response: "JEE Prep CBT:\n- Next.js (App Router), TypeScript & MongoDB Atlas\n- Authentic NTA Computer-Based Test simulator\n- Post-test Weak Concept Analyzer & admin diagnostics\nLive: jee-prep-eight.vercel.app" },
  { patterns: ["carebridge", "hospital", "rural", "health", "techseige"], response: "CareBridge:\n- 9-language Rural & Government Hospital Care Continuity Portal\n- React.js frontend + Flask API + JWT auth\n- Rural Health Cards & paper Rx capture\nLive: carebridge-chi-six.vercel.app" },
  { patterns: ["civic", "accessibility", "wcag", "reverse", "portal"], response: "Accessible Civic Service Portal:\n- WCAG 2.2 AA/AAA citizen service directory\n- React + TypeScript + Express.js monorepo\n- Audited with Lighthouse, Playwright & axe-core\nLive: reverse-engineering-sable.vercel.app" },
  { patterns: ["blog", "inkflow", "flask", "sqlalchemy"], response: "InkFlow Blog Platform:\n- React 19 + Flask + SQLAlchemy + JWT authentication\n- Markdown posts, likes, bookmarks, comments & author profiles\nLive: blog-platform-psi-seven.vercel.app" },
  { patterns: ["task manager", "task management", "task app", "todo"], response: "Task Management App:\n- Full-stack MERN application\n- User registration & secure login\n- JWT auth & protected routes\n- Task CRUD operations\n- MongoDB Atlas cloud\nLive: task-manager-frontend-7qxt.onrender.com" },
  { patterns: ["ecommerce", "e-commerce", "shop", "shopping", "cart", "order"], response: "E-Commerce Web Application:\n- Full-stack MERN project\n- User auth & role-based access\n- Product management & catalog\n- Shopping cart & checkout\n- Order management system\nLive: ecommerce-pi-five-67.vercel.app" },
  { patterns: ["student", "academic", "tracking", "typescript", "supabase"], response: "Student Academic Tracking System - React, TypeScript, Tailwind CSS & Supabase app with Student/Faculty/Admin roles, analytics charts, and PDF/Excel export.\nLive: student-academic-tracking-system.vercel.app" },
  { patterns: ["internship", "job", "career", "looking for", "hire", "hiring", "opportunity", "open to", "work for"], response: "Karthik is actively seeking internship opportunities in:\n- Full-Stack Development\n- Backend Development\n- AI/ML Engineering\n\nOpen to remote and hybrid roles.\nContact: karthikhm171205@gmail.com" },
  { patterns: ["strengths", "qualities", "traits", "personality", "soft skills"], response: "Karthik's key strengths:\n- Problem Solving: breaking complex challenges into manageable solutions\n- Team Collaboration: works effectively in agile teams\n- Continuous Learning: always picking up new technologies\n- Goal-Oriented: delivers structured, quality results" },
  { patterns: ["coursework", "subjects", "courses", "curriculum"], response: "Karthik's relevant coursework:\n- Data Structures & Algorithms\n- Machine Learning\n- Computer Networks\n- Database Management Systems\n- Operating Systems\n- Python Programming\n- Object-Oriented Programming" },
  { patterns: ["resume", "cv", "download"], response: "Click the 'View Resume' button in the Hero section or the navbar to open the resume modal - you can preview and download the PDF from there!" },
  { patterns: ["linkedin", "social", "profile", "connect"], response: "You can find Karthik on LinkedIn - the link is available in the Contact section and footer of this portfolio!" },
  { patterns: ["hello", "hi", "hey", "good morning", "good evening", "good afternoon", "howdy", "greet"], response: "Hey there! I'm Karthik's portfolio assistant. Ask me about his skills, projects, education, internship availability, or how to contact him!" },
  { patterns: ["thank", "thanks", "thank you", "awesome", "great", "cool", "nice", "wonderful"], response: "You're welcome! Feel free to ask anything else about Karthik anytime!" },
  { patterns: ["bye", "goodbye", "see you", "later", "cya"], response: "Goodbye! Come back anytime if you have more questions about Karthik. Have a great day!" },
  { patterns: ["help", "what can you do", "what can you tell", "options", "guide", "menu"], response: "I can answer questions about Karthik H M! Try:\n- Who is Karthik?\n- What are his skills?\n- Tell me about his projects\n- What is his CGPA?\n- Is he open to internships?\n- How to contact him?\n- What is his education?" }
];

const SUGGESTIONS = [
  "Who is Karthik?",
  "What are his skills?",
  "Tell me about his projects",
  "Is he open to internships?",
  "How to contact him?"
];

function getResponse(input) {
  const text = input.toLowerCase().trim();
  for (const entry of KB) {
    if (entry.patterns.some((p) => text.includes(p))) {
      return entry.response;
    }
  }
  return "I can only answer questions about Karthik H M. Try asking about his skills, projects, education, or contact info!";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, from: "bot", text: "Hi! I'm Karthik's portfolio assistant. Ask me anything about Karthik - his skills, projects, education, or how to get in touch!", time: new Date() }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showSugg, setShowSugg] = useState(true);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [messages, open]);

  function sendMessage(text) {
    const userText = text || input.trim();
    if (!userText) return;
    setInput("");
    setShowSugg(false);
    const userMsg = { id: Date.now(), from: "user", text: userText, time: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);
    setTimeout(() => {
      const botText = getResponse(userText);
      setMessages((prev) => [...prev, { id: Date.now() + 1, from: "bot", text: botText, time: new Date() }]);
      setTyping(false);
    }, 700 + Math.random() * 400);
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }

  function fmt(d) {
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  return (
    <>
      <button
        className={"chatbot-fab" + (open ? " chatbot-fab--open" : "")}
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle chatbot"
        id="chatbot-fab-btn"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
        {!open && <span className="chatbot-fab-pulse" />}
      </button>

      <div
        className={"chatbot-window" + (open ? " chatbot-window--open" : "")}
        role="dialog"
        aria-label="Portfolio chatbot"
      >
        <div className="chatbot-header">
          <div className="chatbot-header-avatar"><Bot size={20} /></div>
          <div className="chatbot-header-info">
            <span className="chatbot-header-name">Karthik's Assistant</span>
            <span className="chatbot-header-status">
              <span className="chatbot-online-dot" />
              Online - Ask me anything!
            </span>
          </div>
          <button className="chatbot-close-btn" onClick={() => setOpen(false)} aria-label="Close chat">
            <X size={18} />
          </button>
        </div>

        <div className="chatbot-messages" id="chatbot-messages-area">
          {messages.map((msg) => (
            <div key={msg.id} className={"chatbot-msg chatbot-msg--" + msg.from}>
              {msg.from === "bot" && (
                <div className="chatbot-msg-avatar"><Bot size={14} /></div>
              )}
              <div className="chatbot-msg-bubble">
                <p className="chatbot-msg-text">{msg.text}</p>
                <span className="chatbot-msg-time">{fmt(msg.time)}</span>
              </div>
              {msg.from === "user" && (
                <div className="chatbot-msg-avatar chatbot-msg-avatar--user"><User size={14} /></div>
              )}
            </div>
          ))}

          {typing && (
            <div className="chatbot-msg chatbot-msg--bot">
              <div className="chatbot-msg-avatar"><Bot size={14} /></div>
              <div className="chatbot-msg-bubble chatbot-typing">
                <span /><span /><span />
              </div>
            </div>
          )}

          {showSugg && !typing && messages.length < 2 && (
            <div className="chatbot-suggestions">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  className="chatbot-suggestion-btn"
                  onClick={() => sendMessage(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <div ref={endRef} />
        </div>

        <div className="chatbot-input-area">
          <input
            ref={inputRef}
            type="text"
            className="chatbot-input"
            placeholder="Ask about Karthik..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            id="chatbot-input-field"
            aria-label="Chat input"
          />
          <button
            className="chatbot-send-btn"
            onClick={() => sendMessage()}
            disabled={!input.trim()}
            aria-label="Send"
            id="chatbot-send-btn"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
