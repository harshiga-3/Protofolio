import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { profile, socials } from '../data.js';

const contactCards = [
  { icon: '📧', bg: 'rgba(167,139,250,.1)', label: 'Email', value: profile.email },
  { icon: '📞', bg: 'rgba(45,212,191,.1)', label: 'Phone', value: profile.phone },
  { icon: '📍', bg: 'rgba(251,113,133,.1)', label: 'Location', value: profile.location },
];

const emptyForm = { first: '', last: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  // NOTE: this only shows feedback. Hook up an email service (EmailJS, Formspree, your own API)
  // inside this function to really send the message.
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm(emptyForm);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact">
      <Reveal className="section-header">
        <div className="section-label">Get In Touch</div>
        <h2 className="section-title">Contact Me</h2>
        <div className="divider" />
      </Reveal>

      <div className="contact-grid">
        <Reveal variant="reveal-left">
          <div className="contact-info">
            {contactCards.map((c) => (
              <div className="c-card" key={c.label}>
                <div className="c-icon" style={{ background: c.bg }}>{c.icon}</div>
                <div>
                  <div className="c-label">{c.label}</div>
                  <div className="c-val">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="socials">
            {socials.map((s) => (
              <a key={s.label} className="soc" href={s.href} target="_blank" rel="noreferrer">
                <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: s.icon }} />
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal variant="reveal-right">
          <form className="contact-form" onSubmit={submit}>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input type="text" placeholder="Your name" value={form.first} onChange={update('first')} />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" placeholder="Last name" value={form.last} onChange={update('last')} />
              </div>
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="you@example.com" value={form.email} onChange={update('email')} />
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="Project inquiry…" value={form.subject} onChange={update('subject')} />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="4" placeholder="Tell me about your project…" value={form.message} onChange={update('message')} />
            </div>
            <button
              type="submit"
              className="send-btn"
              style={sent ? { background: 'linear-gradient(135deg,#22c55e,#16a34a)' } : undefined}
            >
              {sent ? '✓ Message Sent!' : 'Send Message ✦'}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
