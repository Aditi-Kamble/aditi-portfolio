import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  const formRef = useRef();

  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const contactDetails = [
    {
      icon: <Mail size={25} />,
      title: "Email",
      value: "kambleaditi69@gmail.com",
      link: "mailto:kambleaditi69@gmail.com",
    },
    {
      icon: <Phone size={25} />,
      title: "Phone",
      value: "+91 7823869683",
      link: "tel:+917823869683",
    },
    {
      icon: <MapPin size={25} />,
      title: "Location",
      value: "Pune, Maharashtra, India",
      link: null,
    },
  ];

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSending(true);
    setStatusMessage("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setIsSuccess(true);
      setStatusMessage(
        "Message sent successfully! Thank you for contacting me."
      );

      formRef.current.reset();

    } catch (error) {
      console.error("EmailJS Error:", error);

      setIsSuccess(false);
      setStatusMessage(
        "Sorry! Message could not be sent. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="contact-section">

      <div className="section-heading">
        <p className="section-subtitle">GET IN TOUCH</p>

        <h1>
          Contact <span>Me</span>
        </h1>

        <p>
          Have an opportunity or project in mind? Let's connect!
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Let's Talk!</h2>

          <p className="contact-description">
            I am currently looking for Web Development internship
            opportunities where I can improve my skills, gain practical
            experience and contribute to real-world projects.
          </p>

          {contactDetails.map((item) => (
            <div className="contact-item" key={item.title}>

              <div className="contact-icon">
                {item.icon}
              </div>

              <div>
                <h3>{item.title}</h3>

                {item.link ? (
                  <a href={item.link}>
                    {item.value}
                  </a>
                ) : (
                  <p>{item.value}</p>
                )}
              </div>

            </div>
          ))}

          <h3 className="follow-heading">Follow Me</h3>

          <div className="contact-socials">

            <a
              href="https://github.com/Aditi-Kamble"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={23} />
            </a>

            <a
              href="https://www.linkedin.com/in/aditi-kamble-42a08b315"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={23} />
            </a>

          </div>

        </div>

        <div className="contact-form-box">

          <div className="form-heading">
            <MessageCircle size={25} />
            <h2>Send Me a Message</h2>
          </div>

          <form ref={formRef} onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="user_name"
                placeholder="Enter your name"
                required
                maxLength="100"
              />
            </div>

            <div className="form-group">
              <label>Your Email</label>
              <input
                type="email"
                name="user_email"
                placeholder="Enter your email"
                required
                maxLength="150"
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="Enter subject"
                required
                maxLength="150"
              />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
                maxLength="3000"
              ></textarea>
            </div>

            <button
              type="submit"
              className="primary-btn send-btn"
              disabled={isSending}
            >
              {isSending ? "Sending..." : "Send Message"}
              {!isSending && <Send size={18} />}
            </button>

            {statusMessage && (
              <p
                className="form-status"
                style={{
                  color: isSuccess ? "#16a34a" : "#dc2626",
                  marginTop: "15px",
                }}
                role="status"
              >
                {statusMessage}
              </p>
            )}

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;