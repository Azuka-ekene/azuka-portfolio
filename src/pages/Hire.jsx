import { useState } from "react";
import NavBar from "../component/NavBar";
import Footer from "../component/Footer";

const Hire = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log(formData);
  };

  return (
    <>
      <NavBar />

      <main className="contact-page">
        <div className="contact-container">

          <section className="contact-copy">
            <p className="section-label">
              LET'S WORK TOGETHER
            </p>

            <h1 className="contact-title">
              Have something
              <span>in mind?</span>
            </h1>

            <p className="contact-description">
              Whether you need a website, frontend support,
              or DevOps expertise, tell me what you're
              working on and how I can help.
            </p>

            <div className="contact-direct">
              <p>Prefer email?</p>

              <a href="mailto:azukaekene03@gmail.com">
                azukaekene03@gmail.com
              </a>
            </div>
          </section>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <div className="form-field">
              <label htmlFor="name">
                Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="email">
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="message">
                Tell me about your project
              </label>

              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="What are you looking to build?"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="form-submit"
            >
              Send message
              <span>↗</span>
            </button>
          </form>

        </div>
      </main>

      <Footer />
    </>
  );
};

export default Hire;