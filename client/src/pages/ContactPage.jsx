import { useNavigate } from "react-router-dom";

function ContactPage() {
  const navigate = useNavigate();

  return (
    <div className="page content-page">
      <header className="header-bar">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="headline">Get in Touch</h1>
        </div>
      </header>

      <section className="panel glass">
        <div className="panel-heading">
          <p className="eyebrow">Contact Information</p>
          <h2>We'd love to hear from you</h2>
          <p className="muted">
            Have questions or feedback? Reach out to us using the information below.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-item">
            <h3>📧 Email</h3>
            <p>support@example.com</p>
          </div>

          <div className="contact-item">
            <h3>📱 Phone</h3>
            <p>+1 (555) 123-4567</p>
          </div>

          <div className="contact-item">
            <h3>📍 Address</h3>
            <p>123 Forum Street<br />Tech City, TC 12345</p>
          </div>

          <div className="contact-item">
            <h3>🕒 Hours</h3>
            <p>Monday - Friday<br />9:00 AM - 5:00 PM</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
