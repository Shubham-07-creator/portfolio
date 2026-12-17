import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Check,
  Copy,
  Send,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function Contact() {
  const { identity, contact } = portfolioData;

  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleCopyEmail = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const hasEmailJsKeys = Boolean(serviceId && templateId && publicKey);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus({
        type: 'error',
        message: 'Please complete all fields before sending.',
      });
      return;
    }

    if (!hasEmailJsKeys) {
      // Graceful fallback to mailto if EmailJS is not configured
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Hi Shubham,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
      );
      window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
      setFormStatus({
        type: 'success',
        message: 'Opening your mail client...',
      });
      return;
    }

    setLoading(true);
    setFormStatus({ type: '', message: '' });

    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
        },
        publicKey
      );

      setFormStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch {
      // Fallback on API error
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Hi Shubham,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
      );
      window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
      setFormStatus({
        type: 'success',
        message: 'Message ready in your email client.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="page-container">
        <SectionHeading
          number="07"
          title={contact.heading}
          intro={contact.line}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column (5 cols): Direct channels */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card with Copy button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="p-5 sm:p-6 rounded-[20px] editorial-card relative group"
            >
              {/* Architectural registration marks */}
              <span className="absolute top-2.5 right-2.5 font-mono text-[10px] text-border/60 group-hover:text-accent/60 select-none pointer-events-none transition-colors" aria-hidden="true">+</span>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-mono text-muted uppercase tracking-wider">
                  Direct Email
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-md border text-xs font-mono transition-colors cursor-pointer ${
                    copied
                      ? 'bg-surface border-success text-success'
                      : 'bg-surface-2 border-border-strong text-text hover:text-accent hover:border-accent'
                  }`}
                  title="Copy email address"
                  aria-label="Copy email"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-success" strokeWidth={1.5} />
                      <span className="text-success">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-muted" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${identity.email}`}
                className="text-base sm:text-lg font-mono font-medium text-accent hover:text-accent-hover underline underline-offset-[3px] transition-colors break-all inline-flex items-center min-h-[44px]"
              >
                {identity.email}
              </a>
            </motion.div>

            {/* Social & Professional Links */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="p-5 sm:p-6 rounded-[20px] editorial-card space-y-4"
            >
              <span className="text-sm font-mono text-muted uppercase tracking-wider block">
                Profiles &amp; Location
              </span>

              {/* LinkedIn */}
              <a
                href={identity.linkedinUrl || identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-surface-2/60 border border-border hover:border-accent text-text group transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FaLinkedin className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span className="text-sm font-medium font-sans">LinkedIn</span>
                </div>
                <ExternalLink className="w-4 h-4 text-muted group-hover:text-accent transition-colors" strokeWidth={1.5} />
              </a>

              {/* GitHub */}
              <a
                href={identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-surface-2/60 border border-border hover:border-accent text-text group transition-colors"
              >
                <div className="flex items-center gap-3">
                  <SiGithub className="w-4 h-4 text-text" aria-hidden="true" />
                  <span className="text-sm font-medium font-sans">GitHub</span>
                </div>
                <ExternalLink className="w-4 h-4 text-muted group-hover:text-accent transition-colors" strokeWidth={1.5} />
              </a>

              {/* LeetCode - only rendered if identity.leetcodeUrl is non-empty */}
              {identity.leetcodeUrl && (
                <a
                  href={identity.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-surface-2/60 border border-border hover:border-accent text-text group transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-4 h-4 text-accent font-bold text-xs flex items-center justify-center font-mono">
                      LC
                    </span>
                    <span className="text-sm font-medium font-sans">LeetCode</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted group-hover:text-accent transition-colors" strokeWidth={1.5} />
                </a>
              )}

              {/* Location */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-2/40 border border-border text-muted text-sm">
                <MapPin className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />
                <span>{identity.location}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column (7 cols): Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="lg:col-span-7 p-5 sm:p-8 rounded-[20px] editorial-card relative group"
          >
            {/* Architectural registration marks */}
            <span className="absolute top-2.5 right-2.5 font-mono text-[10px] text-border/60 group-hover:text-accent/60 select-none pointer-events-none transition-colors" aria-hidden="true">+</span>
            <span className="absolute bottom-2.5 right-2.5 font-mono text-[10px] text-border/60 group-hover:text-accent/60 select-none pointer-events-none transition-colors" aria-hidden="true">+</span>

            <h3 className="text-2xl font-serif font-normal text-text mb-1">
              Send a message
            </h3>
            <p className="text-sm text-muted font-mono mb-6">
              Drop a note regarding opportunities or projects.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-mono text-text mb-1.5 font-medium"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Shubham Kumar"
                  className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-surface-2 border border-border-strong text-text placeholder:text-muted text-sm focus:outline-none focus:border-accent transition-colors font-sans"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-mono text-text mb-1.5 font-medium"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="name@example.com"
                  className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-surface-2 border border-border-strong text-text placeholder:text-muted text-sm focus:outline-none focus:border-accent transition-colors font-sans"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-mono text-text mb-1.5 font-medium"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-lg bg-surface-2 border border-border-strong text-text placeholder:text-muted text-sm focus:outline-none focus:border-accent transition-colors font-sans resize-y"
                />
              </div>

              {formStatus.message && (
                <div
                  role={formStatus.type === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  className={`flex items-start gap-2.5 p-3 rounded-lg text-sm font-mono bg-surface ${
                    formStatus.type === 'error'
                      ? 'border border-error text-error'
                      : 'border border-success text-success'
                  }`}
                >
                  {formStatus.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-error" strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-success" strokeWidth={1.5} aria-hidden="true" />
                  )}
                  <span>{formStatus.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send message</span>
                    <Send className="w-4 h-4" strokeWidth={1.5} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
