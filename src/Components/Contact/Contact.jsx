import { useState } from "react";
import "./Contact.css";
import siteData from "../../assets/site_data";
import Reveal from "../Reveal/Reveal";
import {
  Check,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from "../Icons/Icons";

const WEB3FORMS_KEY = "3814bef9-3942-4483-9339-0b547f1de81e";

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [message, setMessage] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_KEY);

    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message || "Submission failed");
      }

      setStatus("success");
      setMessage("Thanks for reaching out! Your message is on its way — I'll reply soon.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        `Something went wrong. Please try again or email me directly at ${siteData.email}.`
      );
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-grid">
          <Reveal className="contact-info">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Contact
            </span>
            <h2 className="section-title">
              Let&apos;s build{" "}
              <span className="gradient-text">something great</span> together.
            </h2>
            <p className="contact-lead">
              I&apos;m currently available to take on new projects, so feel free
              to send a message about anything you&apos;d like to build. I usually
              reply within 24 hours.
            </p>

            <div className="contact-list">
              <a className="contact-item" href={`mailto:${siteData.email}`}>
                <span className="contact-icon">
                  <Mail />
                </span>
                <span className="contact-item-text">
                  <span>Email</span>
                  <strong>{siteData.email}</strong>
                </span>
              </a>

              <a className="contact-item" href={`tel:${siteData.phoneHref}`}>
                <span className="contact-icon">
                  <Phone />
                </span>
                <span className="contact-item-text">
                  <span>Phone</span>
                  <strong>{siteData.phone}</strong>
                </span>
              </a>

              <div className="contact-item">
                <span className="contact-icon">
                  <MapPin />
                </span>
                <span className="contact-item-text">
                  <span>Location</span>
                  <strong>{siteData.location}</strong>
                </span>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href={siteData.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <Github />
              </a>
              <a
                href={siteData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <Linkedin />
              </a>
              <a
                href={siteData.socials.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="X (Twitter) profile"
              >
                <Twitter />
              </a>
            </div>
          </Reveal>

          <Reveal className="contact-panel" delay={120}>
            <form className="contact-form" onSubmit={onSubmit}>
              <div className="contact-form-head">
                <h3>Send me a message</h3>
                <p>Tell me a little about your project and how I can help.</p>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Jane Doe"
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Your email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="jane@example.com"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Hi Birhanu, I'd love to talk about..."
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary contact-submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Send message"}
                <Send />
              </button>

              {status === "success" || status === "error" ? (
                <p
                  className={`form-status ${status}`}
                  role="status"
                  aria-live="polite"
                >
                  {status === "success" ? <Check /> : null}
                  <span>{message}</span>
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
