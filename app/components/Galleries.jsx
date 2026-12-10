'use client'

import { useEffect, useState } from 'react'
import Script from 'next/script'

export default function Galleries() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!ready) return

    const portfolio = new window.Swiper('.portfolio__container', {
      loop: true,
      navigation: {
        nextEl: '.portfolio__container .swiper-button-next',
        prevEl: '.portfolio__container .swiper-button-prev',
      },
      pagination: {
        el: '.portfolio__container .swiper-pagination',
        clickable: true,
      },
    })
    const testimonials = new window.Swiper('.testimonial__container', {
      loop: true,
      grabCursor: true,
      spaceBetween: 48,
      pagination: {
        el: '.testimonial__container .swiper-pagination',
        clickable: true,
        dynamicBullets: true,
      },
      breakpoints: { 568: { slidesPerView: 2 } },
    })

    return () => {
      portfolio.destroy(true, true)
      testimonials.destroy(true, true)
    }
  }, [ready])

  return <Script src="/assets/js/swiper-bundle.min.js" onReady={() => setReady(true)} />
}
