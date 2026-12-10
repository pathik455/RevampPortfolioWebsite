export default function ProjectInvite() {
  return (
    <section className="project section">
      <div className="project__bg">
        <div className="project__container container grid">
          <div className="project__data">
            <h2 className="project__title">Let’s Work Together</h2>
            <p className="project__description">I’m interested in AI engineering, data platforms, and the tooling that makes them reliable in production.</p>
            <a href="#contact" className="button button--flex button--white">
              Contact me
              <i className="uil uil-message project__icon button__icon"></i>
            </a>
          </div>

          <img src="/assets/img/project.png" alt="" className="project__img" />
        </div>
      </div>

    </section>
  )
}
