"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMessageCircle, FiX, FiSend, FiUser, FiCpu } from "react-icons/fi";

interface Message {
  role: "user" | "bot";
  text: string;
}

const suggestions = [
  "What projects has Mitul built?",
  "What technologies does he use?",
  "Tell me about his experience",
  "How can I contact Mitul?",
];

const knowledgeBase: Record<string, string> = {
  // Greetings
  "hello|hi|hey|greetings": "Hey there! 👋 I'm Mitul's AI assistant. I can tell you about his projects, skills, experience, or how to get in touch. What would you like to know?",
  
  // Projects
  "project|built|portfolio|work": "Mitul has built some impressive projects:\n\n🛰️ **Satellite Image Classifier** — EuroSAT crop classification (92.4% accuracy)\n🔬 **YOLOv12 Research Dashboard** — Hybrid Swin-T model achieving 94.2% mAP (+18% over baseline)\n🔧 **Predictive Maintenance** — GRU+Attention for turbofan RUL prediction (-18% error)\n🤖 **AI Code Review Assistant** — NLP-powered PR analysis (3x faster reviews)\n\nWant details on any specific project?",
  
  // Skills & Tech
  "skill|tech|language|stack|programming|python|react|pytorch": "Mitul's tech arsenal includes:\n\n🧠 **AI/ML**: Python, PyTorch, TensorFlow, Scikit-learn, OpenCV\n🎨 **Frontend**: React, Next.js, TypeScript, Tailwind CSS\n⚙️ **Backend**: FastAPI, Node.js, Flask, PostgreSQL, MongoDB\n🛠️ **Tools**: Git, Docker, Linux, AWS\n\nHe's strongest in Python (95%) and React (90%), with 25+ technologies overall!",
  
  // Experience
  "experience|intern|job|work history|career": "Mitul's professional experience:\n\n🔬 **ML Research Intern** — Developed YOLOv12+Swin-T hybrid model, improved mAP from 79.6% → 94.2%\n💻 **Full-Stack Developer Intern** — Built 3 production dashboards serving 500+ users, reduced API times by 60%\n🌐 **Open Source Contributor** — 15+ merged PRs, improved test coverage by 25%\n\nHe's actively seeking more opportunities!",
  
  // Education
  "education|college|university|degree|study": "Mitul is a 3rd-year B.Tech Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. He's expected to graduate in 2027. 🎓",
  
  // Contact
  "contact|email|reach|hire|connect": "You can reach Mitul through:\n\n📧 Email: mitul@example.com\n🔗 LinkedIn: linkedin.com/in/mitul\n🐙 GitHub: github.com/mitul\n\nOr use the contact form on this page! He's currently open to opportunities. 🚀",
  
  // Currently Building
  "current|building|working on|now": "Mitul is currently working on:\n\n💻 **AI Code Generator** (65% complete) — Fine-tuned LLMs for production code generation\n🤖 **Multi-Agent System** (40%) — Autonomous agents for software engineering\n📊 **ML Monitoring Platform** (30%) — Real-time model drift detection\n\nAlways building, always learning!",
  
  // AI/ML specific
  "machine learning|deep learning|ai|artificial intelligence|neural|model": "Mitul specializes in AI/ML with expertise in:\n\n• Computer Vision (YOLO, CNNs, Swin Transformers)\n• NLP (Transformers, LLMs, text classification)\n• Predictive Analytics (GRU, LSTM, Attention mechanisms)\n• Model Explainability (Grad-CAM, SHAP)\n\nHe's trained 10+ ML models with production-grade accuracy!",
  
  // About
  "about|who|tell me about|introduce": "Mitul is a passionate 3rd-year CSE student from India 🇮🇳, specializing in AI/ML and full-stack development. He's built 15+ projects, mastered 25+ technologies, and contributed 500+ times on GitHub.\n\nHis philosophy: \"The best way to predict the future is to build it.\" 💡",
  
  // Resume
  "resume|cv|download": "You can download Mitul's resume by clicking the 'Download Resume' button in the hero section at the top of this page! 📄",
  
  // Fallback
  "default": "Interesting question! I'm best at answering about Mitul's:\n\n• 🛠️ Projects & work\n• 💻 Technical skills\n• 📋 Experience & education\n• 📬 Contact information\n• 🚀 Current projects\n\nTry asking about any of these topics!",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const [pattern, response] of Object.entries(knowledgeBase)) {
    if (pattern === "default") continue;
    const keywords = pattern.split("|");
    if (keywords.some((kw) => lower.includes(kw))) {
      return response;
    }
  }
  return knowledgeBase["default"];
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Hi! 👋 I'm Mitul's AI assistant. Ask me anything about his skills, projects, or experience!" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    
    setMessages((prev) => [...prev, { role: "user", text: msg }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(msg);
      setMessages((prev) => [...prev, { role: "bot", text: response }]);
      setIsTyping(false);
    }, 600 + Math.random() * 800);
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-primary to-primary-dark text-white flex items-center justify-center shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-shadow"
        aria-label="Toggle AI Chat"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <FiX className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
              <FiMessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-dark animate-pulse" />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[70vh] glass-card rounded-2xl border border-white/10 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-gradient-to-r from-primary/10 to-secondary/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <FiCpu className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold">Ask about Mitul</h4>
                  <p className="text-[10px] text-gray-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> AI-powered • Always online
                  </p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.role === "user" ? "justify-end" : ""}`}
                >
                  {msg.role === "bot" && (
                    <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 mt-1">
                      <FiCpu className="w-3 h-3 text-primary" />
                    </div>
                  )}
                  <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-primary text-white rounded-br-md"
                      : "bg-white/5 text-gray-300 rounded-bl-md border border-white/5"
                  }`}>
                    {msg.text}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-6 h-6 rounded-lg bg-accent/20 flex items-center justify-center shrink-0 mt-1">
                      <FiUser className="w-3 h-3 text-accent" />
                    </div>
                  )}
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                    <FiCpu className="w-3 h-3 text-primary" />
                  </div>
                  <div className="bg-white/5 rounded-2xl rounded-bl-md px-4 py-3 border border-white/5">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div key={i} animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => handleSend(s)} className="text-[10px] px-2.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all">
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-white/10">
              <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-primary/40 transition-all"
                />
                <motion.button type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white hover:bg-primary-dark transition-colors">
                  <FiSend className="w-3.5 h-3.5" />
                </motion.button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
