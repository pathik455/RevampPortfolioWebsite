export default function About() {
  return (
    <section className="about section" id="about">
      <h2 className="section__title">About Me</h2>

      <div className="about__container container grid">
        <img src="/assets/img/about.png" alt="" className="about__img" />

        <div className="about__data">
          <p className="about__description">My work spans cloud ingestion, production incident response, and enterprise integrations across Splunk and ServiceNow. I focus on the parts that make data dependable: validating it at the boundary, tracking how it moves, and automating the checks teams run before a release.</p>
            <div className="about__buttons">
              <a href="mailto:pathik455@gmail.com?subject=CV%20request" className="button button--flex">
                Request CV <i className="uil uil-envelope button__icon"></i>
              </a>
            </div>
        </div>
      </div>
    </section>
  )
}
