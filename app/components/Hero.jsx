export default function Hero() {
  return (
    <section className="home section" id="home">
      <div className="home__container container grid">
        <div className="home__content grid">
          <div className="home__social">
            <a href="https://x.com/pathik455" target="_blank" className="home__social-icon" aria-label="Pathik Shah on X">
              <i className="uil uil-x-logo home__x" aria-hidden="true"></i>
            </a>
            <a href="https://www.youtube.com/channel/UCLnk_QrbvOm1mvlKJPgr6WQ" target="_blank" className="home__social-icon" aria-label="Pathik Shah on YouTube">
              <i className="uil uil-youtube home__youtube" aria-hidden="true"></i>
            </a>
            <a href="https://www.linkedin.com/in/pathik455/" target="_blank" className="home__social-icon" aria-label="Pathik Shah on LinkedIn">
              <i className="uil uil-linkedin home__linkedin" aria-hidden="true"></i>
            </a>
            <a href="https://github.com/pathik455" target="_blank" className="home__social-icon" aria-label="Pathik Shah on GitHub">
              <i className="uil uil-github home__github" aria-hidden="true"></i>
            </a>
            <a href="https://www.instagram.com/pathik455/" target="_blank" className="home__social-icon" aria-label="Pathik Shah on Instagram">
              <i className="uil uil-instagram home__insta" aria-hidden="true"></i>
            </a>
            <a href="https://edocode.co.in" target="_blank" className="home__social-icon" aria-label="Discord: pathik455 (opens Edocode)">
              <i className="uil uil-discord" aria-hidden="true"></i>
            </a>
          </div>

          <div className="home__img">
            <img src="/assets/img/perfil.png" alt="Pathik Shah" />
          </div>

          <div className="home__data">
            <h1 className="home__title">Pathik Shah<span>.</span></h1>
            <p className="home__subtitle">AI Engineering · Data Systems</p>
            <p className="home__description">I’m a software engineer at Crest Data Systems. I build production data integrations, make ingestion observable, and automate validation. My engineering focus is building reliable data foundations for AI systems.</p>
            <a href="#experience" className="button button--flex">
              View Experience <i className="uil uil-arrow-right button__icon" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div className="home__scroll">
          <a href="#about" className="home__scroll-button button--flex">
            <i className="uil uil-mouse home__scroll-mouse"></i>
            <span className="home__scroll-name">Scroll Down</span>
            <i className="uil uil-angle-double-down home__scroll-arrow"></i>
          </a>
        </div>
      </div>
    </section>
  )
}
