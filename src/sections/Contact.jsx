
import { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SafeExternalLink } from '../components/SafeExternalLink';
import { Reveal } from '../components/Reveal';

export function Contact({ onResumeClick }) {
  const [copied, setCopied] = useState(false);

  const [formState, handleSubmit, resetForm] = useForm('mdezjddw');

  async function handleCopyEmail() {
    if (!SITE_CONFIG.contactEmail) return;

    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      className="section contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-spread">
          <Reveal className="contact-copy">
            <span className="section-index">08 / Contact</span>

            <h2 id="contact-heading" className="contact-headline">
              Have an idea? <em className="serif-italic">Let&rsquo;s connect.</em>
            </h2>

            <p className="contact-text">
              I&rsquo;m open to conversations about internships, software
              engineering mentorship, collaborative projects, and learning
              opportunities with thoughtful teams.
            </p>

            <div className="contact-cta-row">
              {SITE_CONFIG.contactEmail ? (
                <>
                  <SafeExternalLink
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="btn btn-primary"
                    newTab={false}
                  >
                    <Mail size={17} aria-hidden="true" />
                    <span>Send an Email</span>
                  </SafeExternalLink>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCopyEmail}
                  >
                    {copied ? (
                      <>
                        <Check size={16} aria-hidden="true" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </>
              ) : (
                <SafeExternalLink
                  href={SITE_CONFIG.social.linkedin}
                  className="btn btn-primary"
                >
                  <Linkedin size={17} aria-hidden="true" />
                  <span>Message on LinkedIn</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </SafeExternalLink>
              )}

              <button
                type="button"
                className="btn btn-secondary"
                onClick={onResumeClick}
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>

            <div className="contact-form-wrapper">
              <h3 className="contact-form-heading">Send a message</h3>

              {formState.succeeded ? (
                <div className="contact-form-status contact-form-success" role="status">
                  <Check size={20} aria-hidden="true" />
                  <div>
                    <strong>Message submitted successfully.</strong>
                    <p>Thank you for reaching out. I&rsquo;ll get back to you as soon as possible.</p>
                  </div>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={resetForm}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  className="contact-form"
                  onSubmit={handleSubmit}
                  aria-label="Professional contact form"
                >
                  {/* Spam honeypot: genuine visitors should leave this empty. */}
                  <div className="contact-form-honeypot" aria-hidden="true">
                    <label htmlFor="contact-website">
                      Leave this field empty
                    </label>
                    <input
                      id="contact-website"
                      type="text"
                      name="_gotcha"
                      tabIndex="-1"
                      autoComplete="off"
                    />
                  </div>

                  <div className="contact-form-grid">
                    <div className="contact-form-field">
                      <label className="contact-form-label" htmlFor="contact-name">
                        Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        className="contact-form-control"
                        id="contact-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        placeholder="Your name"
                        minLength={2}
                        maxLength={100}
                        required
                      />
                      <ValidationError
                        prefix="Name"
                        field="name"
                        errors={formState.errors}
                      />
                    </div>

                    <div className="contact-form-field">
                      <label className="contact-form-label" htmlFor="contact-email">
                        Email address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        className="contact-form-control"
                        id="contact-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        maxLength={254}
                        required
                      />
                      <ValidationError
                        prefix="Email"
                        field="email"
                        errors={formState.errors}
                      />
                    </div>

                    <div className="contact-form-field contact-form-field-full">
                      <label className="contact-form-label" htmlFor="contact-subject">
                        Subject <span aria-hidden="true">*</span>
                      </label>
                      <input
                        className="contact-form-control"
                        id="contact-subject"
                        type="text"
                        name="subject"
                        placeholder="What would you like to discuss?"
                        minLength={3}
                        maxLength={150}
                        required
                      />
                      <ValidationError
                        prefix="Subject"
                        field="subject"
                        errors={formState.errors}
                      />
                    </div>

                    <div className="contact-form-field contact-form-field-full">
                      <label className="contact-form-label" htmlFor="contact-message">
                        Message <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        className="contact-form-control contact-form-textarea"
                        id="contact-message"
                        name="message"
                        placeholder="Write your message here..."
                        rows={6}
                        minLength={10}
                        maxLength={5000}
                        required
                      />
                      <ValidationError
                        prefix="Message"
                        field="message"
                        errors={formState.errors}
                      />
                    </div>
                  </div>

                  {formState.errors && (
                    <p className="contact-form-error" role="alert">
                      Your message could not be submitted. Please check the
                      fields and try again. If the problem continues, use the
                      email contact option.
                    </p>
                  )}

                  <p className="contact-form-privacy">
                    Your information will be processed by Formspree to deliver
                    your message. Please do not submit passwords, financial
                    information, government IDs, or other sensitive personal
                    information.
                  </p>

                  <div className="contact-form-actions">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={formState.submitting}
                    >
                      <Mail size={16} aria-hidden="true" />
                      <span>
                        {formState.submitting ? 'Sending...' : 'Send Message'}
                      </span>
                    </button>

                    {formState.submitting && (
                      <span className="contact-form-progress" role="status">
                        Submitting your message...
                      </span>
                    )}
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal className="contact-channels" delay={1}>
            <div className="channel-row">
              <div className="channel-label">
                <Mail size={17} aria-hidden="true" />
                <span>Email</span>
              </div>

              {SITE_CONFIG.contactEmail ? (
                <SafeExternalLink
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="channel-value channel-link"
                  newTab={false}
                >
                  {SITE_CONFIG.contactEmail}
                </SafeExternalLink>
              ) : (
                <div className="channel-value-stack">
                  <span className="channel-value channel-muted">
                    Not yet published
                  </span>
                  <span className="channel-hint">
                    Configurable via <code>VITE_CONTACT_EMAIL</code> before
                    deployment so no unverified address is exposed.
                  </span>
                </div>
              )}
            </div>

            <div className="channel-row">
              <div className="channel-label">
                <Linkedin size={17} aria-hidden="true" />
                <span>LinkedIn</span>
              </div>

              <SafeExternalLink
                href={SITE_CONFIG.social.linkedin}
                className="channel-value channel-link"
              >
                <span>linkedin.com/in/laxmikanta-singh</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </SafeExternalLink>
            </div>

            <div className="channel-row">
              <div className="channel-label">
                <Github size={17} aria-hidden="true" />
                <span>GitHub</span>
              </div>

              <SafeExternalLink
                href={SITE_CONFIG.social.github}
                className="channel-value channel-link"
              >
                <span>github.com/laxmikantasingh104-ops</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </SafeExternalLink>
            </div>

            <div className="channel-row">
              <div className="channel-label">
                <span className="channel-dot" aria-hidden="true" />
                <span>Location</span>
              </div>
              <span className="channel-value">
                {SITE_CONFIG.education.location}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
