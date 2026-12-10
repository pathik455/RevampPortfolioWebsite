import ContactForm from './ContactForm'

export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <h2 className="section__title">Contact me</h2>
      <span className="section__subtitle">Get in touch</span>

      <div className="contact__container container grid">
        <div>
          <div className="contact__information">
            <i className="uil uil-envelope-alt contact__icon"></i>

            <div>
              <h3 className="contact__title">Email</h3>
              <a className="contact__subtitle" href="mailto:pathik455@gmail.com">pathik455@gmail.com</a>
            </div>
          </div>

          <div className="contact__information">
            <i className="uil uil-map-marker contact__icon"></i>

            <div>
              <h3 className="contact__title">Location</h3>
              <span className="contact__subtitle">Ahmedabad, Gujarat</span>
            </div>
          </div>
        </div>

        <ContactForm>
          <div className="contact__inputs grid">
            <div className="contact__content">
              <label htmlFor="name" className="content__label">Name</label>
              <input type="text" id="name" name="name" required className="contact__input" />
            </div>
            <div className="contact__content">
              <label htmlFor="email" className="content__label">Email</label>
              <input type="email" id="email" name="email" required className="contact__input" />
            </div>
          </div>
          <div className="contact__content">
            <label htmlFor="project" className="content__label">Project</label>
            <input type="text" id="project" name="project" required className="contact__input" />
          </div>
          <div className="contact__content">
            <label htmlFor="message" className="content__label">Message</label>
            <textarea rows="7" id="message" name="message" required className="contact__input"></textarea>
          </div>

          <div>
            <button type="submit" className="button button--flex">Open email draft ↗</button>
          </div>
        </ContactForm>
      </div>
    </section>
  )
}
