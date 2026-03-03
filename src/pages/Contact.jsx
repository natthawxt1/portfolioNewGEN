import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });
  const change = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div
          key="success"
          className="contact-success"
          initial={{ opacity:0, scale:0.85 }}
          animate={{ opacity:1, scale:1 }}
          transition={{ type:"spring", stiffness:320, damping:24 }}
        >
          <div style={{ fontSize:48, marginBottom:12 }}>✅</div>
          <div style={{ fontFamily:"var(--font-head)", fontSize:20, fontWeight:700 }}>Message Sent!</div>
          <div style={{ color:"var(--muted)", marginTop:8, fontSize:13 }}>
            I'll get back to you within 24 hours.
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="form"
          className="contact-form"
          initial={{ opacity:0, y:10 }}
          animate={{ opacity:1, y:0 }}
          transition={{ duration:0.3 }}
        >
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Name</label>
              <input className="form-input" name="name" placeholder="Your name" value={form.name} onChange={change} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" name="email" type="email" placeholder="your@email.com" value={form.email} onChange={change} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Subject</label>
            <input className="form-input" name="subject" placeholder="What's this about?" value={form.subject} onChange={change} />
          </div>
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea className="form-input" name="message" placeholder="Tell me about your project..." value={form.message} onChange={change} />
          </div>
          <motion.button
            className="send-btn"
            whileHover={{ y:-2 }}
            whileTap={{ scale:0.96 }}
            onClick={() => form.name && form.email && setSent(true)}
          >
            SEND MESSAGE →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
