export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__bg">
        <div className="footer__container container grid">
          <div>
            <h1 className="footer__title">Pathik</h1>
            <span className="footer__subtitle">AI Engineering · Data Systems</span>
          </div>
          <ul className="footer__links">
            <li>
              <a href="#experience" className="footer__link">Experience</a>
            </li>
            <li>
              <a href="#portfolio" className="footer__link">Portfolio</a>
            </li>
            <li>
              <a href="#contact" className="footer__link">Contact</a>
            </li>
          </ul>

          <div className="footer__socials">
            <a href="https://x.com/pathik455" target="_blank" className="footer__social" aria-label="Pathik Shah on X">
              <i className="uil uil-x-logo footer__x" aria-hidden="true"></i>
            </a>
            <a href="https://www.youtube.com/channel/UCLnk_QrbvOm1mvlKJPgr6WQ" target="_blank" className="footer__social" aria-label="Pathik Shah on YouTube">
              <i className="uil uil-youtube footer__youtube" aria-hidden="true"></i>
            </a>
            <a href="https://www.linkedin.com/in/pathik455/" target="_blank" className="footer__social" aria-label="Pathik Shah on LinkedIn">
              <i className="uil uil-linkedin footer__linkedin" aria-hidden="true"></i>
            </a>
            <a href="https://github.com/pathik455" target="_blank" className="footer__social" aria-label="Pathik Shah on GitHub">
              <i className="uil uil-github footer__github" aria-hidden="true"></i>
            </a>
            <a href="https://www.instagram.com/pathik455/" target="_blank" className="footer__social" aria-label="Pathik Shah on Instagram">
              <i className="uil uil-instagram footer__insta" aria-hidden="true"></i>
            </a>
            <a href="https://edocode.co.in" target="_blank" className="footer__social" aria-label="Discord: pathik455 (opens Edocode)">
              <i className="uil uil-discord" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <p className="footer__copy">&#169; Pathik455. No rights reserved :)</p>
      </div>
    </footer>
  )
}
