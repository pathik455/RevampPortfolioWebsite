export default function Projects() {
  return (
    <section className="portfolio section" id="portfolio">
      <h2 className="section__title">Selected Projects</h2>

      <div className="portfolio__container container swiper-container">
          <div className="swiper-wrapper">
            <div className="portfolio__content grid swiper-slide">
              <img src="/assets/img/portfolio3.png" alt="" className="portfolio__img" />

              <div className="portfolio__data">
                <h3 className="portfolio__title">Prompt-Share</h3>
                <p className="portfolio__description">A Next.js application for sharing and discovering reusable AI prompts.</p>
                <a href="https://prompt-share-sepia.vercel.app/" className="button button--flex button--small portfolio__button">
                  Live Demo
                  <i className="uil uil-arrow-right button__icon"></i>
                </a>
              </div>
            </div>

            <div className="portfolio__content grid swiper-slide">
              <img src="/assets/img/portfolio1.png" alt="" className="portfolio__img" />

              <div className="portfolio__data">
                <h3 className="portfolio__title">DevBlog</h3>
                <p className="portfolio__description">A publishing platform for developers, built with React, Node.js, and MongoDB.</p>
                <a href="https://github.com/pathik455/DevBlog" className="button button--flex button--small portfolio__button">
                  GitHub repo
                  <i className="uil uil-arrow-right button__icon"></i>
                </a>
              </div>
            </div>

            <div className="portfolio__content grid swiper-slide">
              <img src="/assets/img/portfolio2.png" alt="" className="portfolio__img" />

              <div className="portfolio__data">
                <h3 className="portfolio__title">NovaticHealthcare</h3>
                <p className="portfolio__description">A responsive healthcare website built with HTML, CSS, and JavaScript.</p>
                <a href="https://pathik455.github.io/Novatic-Healthcare/" className="button button--flex button--small portfolio__button">
                  Live Demo
                  <i className="uil uil-arrow-right button__icon"></i>
                </a>
              </div>
            </div>

          </div>

        <div className="swiper-button-next">
          <i className="uil uil-angle-right-b swiper-portfolio-icon"></i>
        </div>
        <div className="swiper-button-prev">
          <i className="uil uil-angle-left-b swiper-portfolio-icon"></i>
        </div>

        <div className="swiper-pagination"></div>
      </div>
    </section>
  )
}
