/*==================== MENU SHOW Y HIDDEN ====================*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
/* Validate if constant exist s */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== ACCORDION SKILLS ====================*/
const skillsContent = document.getElementsByClassName("skills__content"),
      skillsHeader = document.querySelectorAll(' .skills__header')
    
function toggleskills(){
    let itemClass = this.parentNode.className

    for (let i = 0; i < skillsContent.length ; i++){
        skillsContent[i].className='skills__content skills__close'
    }
    if(itemClass ==='skills__content skills__close'){
        this.parentNode.className = 'skills__content skills__open'
    }
}

skillsHeader.forEach((el) => {
    el.addEventListener('click', toggleskills)
})

/*==================== QUALIFICATION TABS ====================*/
const tabs = document.querySelectorAll('[data-target]')
const tabContents = document.querySelectorAll('[data-content]')

tabs.forEach(tab =>{
    tab.addEventListener('click', () =>{
        const target = document.querySelector(tab.dataset.target)

        tabContents.forEach(tabContent =>{
            tabContent.classList.remove('qualification__active')
        })
        target.classList.add('qualification__active')

        tabs.forEach(tab =>{
            tab.classList.remove('qualification__active')
        })
        tab.classList.add('qualification__active')
    })
})
/*==================== SERVICES MODAL ====================*/
const modalViews = document.querySelectorAll('.services__modal'),
      modalBtns = document.querySelectorAll('.services__button'),
      modalCloses = document.querySelectorAll('.services__modal-close')

function showService(selected) {
    modalViews.forEach((panel, index) => {
        const open = index === selected
        panel.classList.toggle('active-modal', open)
        modalBtns[index].setAttribute('aria-expanded', String(open))
    })
}

modalViews.forEach((panel, index) => {
    panel.id = 'service-' + index
    panel.setAttribute('role', 'region')
    panel.setAttribute('aria-label', panel.querySelector('h4').textContent.trim())
    const trigger = modalBtns[index]
    const close = modalCloses[index]
    trigger.setAttribute('aria-controls', panel.id)
    trigger.setAttribute('aria-expanded', 'false')
    close.setAttribute('aria-label', 'Close details')
    trigger.onclick = () => {
        showService(index)
        close.focus({preventScroll:true})
        requestAnimationFrame(async () => {
            await Promise.allSettled(panel.getAnimations().map(animation => animation.finished))
            if (panel.classList.contains('active-modal')) {
                panel.parentElement.scrollIntoView({block:'nearest'})
            }
        })
    }
    close.onclick = () => {
        showService(-1)
        trigger.focus({preventScroll:true})
    }
})

/*==================== PORTFOLIO SWIPER  ====================*/
let swiperPortfolio = new Swiper('.portfolio__container', {
    cssMode: false,
    loop: true,

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.portfolio__container .swiper-pagination',
      clickable: true,
    },
});

/*==================== TESTIMONIAL ====================*/
let swiperTestimonial = new Swiper('.testimonial__container', {
    loop: true,
    grabCursor: true,
    spaceBetween: 48,

    pagination: {
      el: '.testimonial__container .swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
    breakpoints:{
        568:{
            slidesPerView: 2,
        }
    },
});

const themeButton = document.getElementById('theme-button')
function applyTheme(dark) {
    document.body.classList.toggle('dark-theme', dark)
    themeButton.classList.toggle('uil-sun', dark)
    themeButton.classList.toggle('uil-moon', !dark)
    themeButton.setAttribute('aria-label', dark ? 'Use light theme' : 'Use dark theme')
}
applyTheme(localStorage.getItem('selected-theme') !== 'light')
themeButton.onclick = () => {
    const dark = !document.body.classList.contains('dark-theme')
    applyTheme(dark)
    localStorage.setItem('selected-theme', dark ? 'dark' : 'light')
}

const navList = document.querySelector('.nav__list')
let previousLink
function positionCapsule(link) {
    const left = link.offsetLeft
    const top = link.offsetTop
    if (previousLink && previousLink !== link) {
        navList.dataset.horizontal = left >= previousLink.offsetLeft ? 'right' : 'left'
        navList.dataset.vertical = top >= previousLink.offsetTop ? 'down' : 'up'
    }
    previousLink = link
    navList.style.setProperty('--pill-left', left + 'px')
    navList.style.setProperty('--pill-right', (navList.clientWidth - left - link.offsetWidth) + 'px')
    navList.style.setProperty('--pill-top', top + 'px')
    navList.style.setProperty('--pill-bottom', (navList.clientHeight - top - link.offsetHeight) + 'px')
    navList.dataset.positioned = ''
}

function updateScroll() {
    let current = navLink[0]
    for (const link of navLink) {
        if (document.querySelector(link.hash).getBoundingClientRect().top <= 110) current = link
    }
    if (scrollY > 0 && window.innerHeight + scrollY >= document.documentElement.scrollHeight - 1) {
        current = navLink[navLink.length - 1]
    }
    if (current.getAttribute('aria-current') !== 'location') {
        navLink.forEach(link => {
            link.classList.toggle('active-link', link === current)
            if (link === current) link.setAttribute('aria-current', 'location')
            else link.removeAttribute('aria-current')
        })
        positionCapsule(current)
    }
    document.querySelector('.header').classList.toggle('scroll-header', scrollY >= 80)
    document.querySelector('.scrollup').classList.toggle('show-scroll', scrollY > 560)
}
window.addEventListener('scroll', updateScroll, {passive:true})
updateScroll()
const navResize = new ResizeObserver(() => {
    updateScroll()
    positionCapsule(navList.querySelector('.active-link'))
})
navResize.observe(navList)
navLink.forEach(link => navResize.observe(link))

for (const control of [themeButton, navToggle, navClose, ...skillsHeader, ...tabs, ...modalBtns, ...modalCloses]) {
    control.tabIndex = 0
    control.setAttribute('role','button')
    control.addEventListener('keydown', event => {
        if (['Enter',' '].includes(event.key)) {
            event.preventDefault()
            control.click()
        }
    })
}
navToggle.setAttribute('aria-label','Open navigation')
navClose.setAttribute('aria-label','Close navigation')
document.querySelector('.scrollup').setAttribute('aria-label','Back to top')
document.querySelectorAll('.home__social-icon,.footer__social').forEach(link => {
    link.setAttribute('aria-label',new URL(link.href).hostname.replace('www.',''))
})
document.addEventListener('keydown',event => {
    const dialog = document.querySelector('.active-modal')

    if (event.key !== 'Escape') return
    if (dialog) dialog.querySelector('.services__modal-close').click()
    if (navMenu.classList.contains('show-menu')) {
        linkAction()
        navToggle.focus()
    }
})
document.addEventListener('click',event => {
    if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) linkAction()
    navToggle.setAttribute('aria-expanded',navMenu.classList.contains('show-menu'))
    skillsHeader.forEach(header => header.setAttribute('aria-expanded',header.parentElement.classList.contains('skills__open')))
    tabs.forEach(tab => tab.setAttribute('aria-pressed',tab.classList.contains('qualification__active')))
})
document.querySelector('.contact__form').onsubmit = event => {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const body = fields.get('message') + '\n\n' + fields.get('name') + '\n' + fields.get('email')
    location.href = 'mailto:pathik455@gmail.com?subject=' + encodeURIComponent(fields.get('project')) + '&body=' + encodeURIComponent(body)
}
