export default function Testimonials() {
  return (
    <section className="testimonial section">
      <h2 className="section__title">Testimonial</h2>
      <span className="section__subtitle">My clients saying</span>

      <div className="testimonial__container container swiper-container">
        <div className="swiper-wrapper">

          <div className="testimonial__content swiper-slide">
            <div className="testimonial__data">
              <div className="testimonial__header">
                <img src="/assets/img/testimonial1.jpeg" alt="" className="testimonial__img" />

                <div>
                  <h3 className="testimonial__name">Priyansh Agrawal</h3>
                  <span className="testimonial__client">TLE Eliminator - Founder</span>
                </div> 
              </div>

              <div>
                <i className="uil uil-favorite testimonial__icon-star"></i>
                <i className="uil uil-favorite testimonial__icon-star"></i>
                <i className="uil uil-favorite testimonial__icon-star"></i>
                <i className="uil uil-favorite testimonial__icon-star"></i>
                <i className="uil uil-favorite testimonial__icon-star"></i>
              </div>
            </div>

            <p className="testimonial__description">It was amazing work with Pathik. Satisfied with his work and would surely recommend him.</p>
          </div>

          <div className="testimonial__content swiper-slide">
            <div className="testimonial__data">
              <div className="testimonial__header">
                <img src="/assets/img/testimonial2.jpeg" alt="" className="testimonial__img" />

                <div>
                  <h3 className="testimonial__name">Shaurya Sinha</h3>
                  <span className="testimonial__client">Devtown - Founder</span>
                </div> 
              </div>

              <div>
                <i className="uil uil-favorite testimonial__icon-star"></i>
                <i className="uil uil-favorite testimonial__icon-star"></i>
                <i className="uil uil-favorite testimonial__icon-star"></i>
                <i className="uil uil-favorite testimonial__icon-star"></i>
                <i className="uil uil-favorite testimonial__icon-star"></i>
              </div>
            </div>

            <p className="testimonial__description">Exceptional work! He has delivered outstanding growth and community building solutions that surpassed our expectations. Highly recommend their expertise and professionalism.</p>
          </div>

          <div className="testimonial__content swiper-slide">
            <div className="testimonial__data">
              <div className="testimonial__header">
                <img src="/assets/img/testimonial3.jpeg" alt="" className="testimonial__img" />

                <div>
                  <h3 className="testimonial__name">Amit Tiwari</h3>
                  <span className="testimonial__client">Tech-Influencer</span>
                </div> 
              </div>

              <div>
                <i className="uil uil-favorite testimonial__icon-star"></i>
                <i className="uil uil-favorite testimonial__icon-star"></i>
                <i className="uil uil-favorite testimonial__icon-star"></i>
                <i className="uil uil-favorite testimonial__icon-star"></i>
                <i className="uil uil-favorite testimonial__icon-star"></i>
              </div>
            </div>

            <p className="testimonial__description">Pathik has exceeded all expectations with their top-notch Project work. Their expertise and commitment to excellence shine through. Highly satisfied.</p>
          </div>
        </div>

        <div className="swiper-pagination swiper-pagination-testimonial"></div>
      </div>
    </section>
  )
}
