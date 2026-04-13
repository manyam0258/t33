'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import SectionEyebrow from '@/components/ui/SectionEyebrow';
import { useScrollAnimations, useMagneticButtons } from '@/lib/animations';

type FormState = 'idle' | 'loading' | 'success' | 'error';

const categoryOptions = ['Furniture', 'Materials', 'Lighting', 'Hardware', 'Partnership', 'Other'];

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', category: '', message: ''
  });

  useScrollAnimations();
  useMagneticButtons();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      return;
    }

    setFormState('loading');

    // Simulate submission delay (replace with actual API call later)
    await new Promise(resolve => setTimeout(resolve, 1500));

    setFormState('success');
    setFormData({ name: '', email: '', phone: '', company: '', category: '', message: '' });

    // Reset after 5 seconds
    setTimeout(() => setFormState('idle'), 5000);
  };

  return (
    <>
      {/* Contact Section */}
      <section className="section pt-40">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Contact Info */}
            <div>
              <SectionEyebrow number="05" label="CONTACT" />
              <h1 className="reveal-text text-off-white mb-6"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-tight)' }}>
                Begin the<br />Conversation
              </h1>
              <p className="reveal-text text-silver mb-10" style={{ lineHeight: 'var(--leading-relaxed)' }}>
                Whether you&apos;re envisioning a new project, exploring our partner brands,
                or seeking a consultation—we&apos;re here to listen and collaborate.
              </p>

              <div className="space-y-8">
                <div className="reveal-text flex items-start gap-4">
                  <MapPin size={20} className="text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-off-white text-sm font-medium mb-1" style={{ fontFamily: 'var(--font-body)' }}>Address</p>
                    <p className="text-silver text-sm">
                      Flat No. 101, Plot No. 113,<br />
                      10 By Ista Homes, Jubilee Hills,<br />
                      Hyderabad — 500033
                    </p>
                  </div>
                </div>
                <div className="reveal-text flex items-start gap-4">
                  <Phone size={20} className="text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-off-white text-sm font-medium mb-1" style={{ fontFamily: 'var(--font-body)' }}>Phone</p>
                    <a href="tel:+919876543210" className="text-silver text-sm hover:text-accent transition-colors">+91 98765 43210</a>
                  </div>
                </div>
                <div className="reveal-text flex items-start gap-4">
                  <Mail size={20} className="text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-off-white text-sm font-medium mb-1" style={{ fontFamily: 'var(--font-body)' }}>Email</p>
                    <a href="mailto:info@t33.co.in" className="text-silver text-sm hover:text-accent transition-colors">info@t33.co.in</a>
                  </div>
                </div>
                <div className="reveal-text flex items-start gap-4">
                  <Clock size={20} className="text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-off-white text-sm font-medium mb-1" style={{ fontFamily: 'var(--font-body)' }}>Hours</p>
                    <p className="text-silver text-sm">Mon – Sat, 10:00 – 18:00 IST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="reveal-text">
              {formState === 'success' ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-20">
                  <CheckCircle size={48} className="text-success mb-6" />
                  <h3 className="text-off-white text-2xl mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                    Enquiry Received
                  </h3>
                  <p className="text-silver max-w-sm">
                    Thank you for reaching out. Our team will review your enquiry
                    and respond within 1–2 business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-0">
                  {/* Name */}
                  <div className="form-field">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      placeholder=" "
                      required
                      id="contact-name"
                    />
                    <label htmlFor="contact-name" className="form-label">Full Name *</label>
                  </div>

                  {/* Email */}
                  <div className="form-field">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      placeholder=" "
                      required
                      id="contact-email"
                    />
                    <label htmlFor="contact-email" className="form-label">Email Address *</label>
                  </div>

                  {/* Phone */}
                  <div className="form-field">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-input"
                      placeholder=" "
                      id="contact-phone"
                    />
                    <label htmlFor="contact-phone" className="form-label">Phone Number</label>
                  </div>

                  {/* Company */}
                  <div className="form-field">
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="form-input"
                      placeholder=" "
                      id="contact-company"
                    />
                    <label htmlFor="contact-company" className="form-label">Company / Project</label>
                  </div>

                  {/* Category */}
                  <div className="form-field">
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="form-select"
                      id="contact-category"
                    >
                      <option value="">Select Area of Interest</option>
                      {categoryOptions.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="form-field">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="form-input resize-none"
                      placeholder=" "
                      rows={5}
                      required
                      id="contact-message"
                    />
                    <label htmlFor="contact-message" className="form-label">Your Message *</label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={formState === 'loading'}
                    className="w-full py-4 bg-accent text-black text-[12px] font-medium tracking-[0.2em] uppercase
                               hover:bg-off-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
                               active:scale-[0.98] mt-4"
                    style={{ fontFamily: 'var(--font-body)' }}
                    data-magnetic="true"
                  >
                    {formState === 'loading' ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : formState === 'error' ? (
                      <span className="flex items-center justify-center gap-2 text-error">
                        <AlertCircle size={14} /> Something went wrong. Try again.
                      </span>
                    ) : (
                      'Send Enquiry'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative" style={{ height: '400px', background: 'var(--color-charcoal)' }}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.4!2d78.4!3d17.43!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI1JzQ4LjAiTiA3OMKwMjQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
          width="100%" height="100%"
          style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) saturate(0.3) brightness(0.5)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="T33 Enterprises Location"
        />
      </section>
    </>
  );
}
