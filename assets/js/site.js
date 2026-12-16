/*
 * Site-wide behaviour: navigation state and scroll reveal animations.
 * @author: Midhunhk
 */
(function () {
    const nav = document.getElementById('mhNav')

    if (nav) {
        const toggle = nav.querySelector('.mh-nav__toggle')

        // Switch the transparent navbar to a solid one once the page scrolls
        const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > 24)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })

        // Mobile menu toggle
        toggle.addEventListener('click', () => {
            const open = nav.classList.toggle('is-open')
            toggle.setAttribute('aria-expanded', open)
        })

        // Close the mobile menu after picking a link
        nav.querySelectorAll('.mh-nav__menu a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('is-open')
                toggle.setAttribute('aria-expanded', false)
            })
        })
    }

    // Show the "Privacy & cookie settings" link only when Google's consent
    // message (AdSense Privacy & messaging) is active and GDPR applies to the
    // visitor. Elsewhere, or when the script is blocked, it stays hidden.
    const consentLink = document.getElementById('mhConsentLink')
    if (consentLink) {
        window.googlefc = window.googlefc || {}
        window.googlefc.callbackQueue = window.googlefc.callbackQueue || []
        window.googlefc.callbackQueue.push({
            'CONSENT_API_READY': () => {
                if (typeof window.__tcfapi !== 'function') return
                window.__tcfapi('addEventListener', 2.2, (tcData, success) => {
                    if (success && tcData && tcData.gdprApplies) consentLink.hidden = false
                })
            }
        })
        consentLink.querySelector('a').addEventListener('click', (event) => {
            event.preventDefault()
            window.googlefc.callbackQueue.push(window.googlefc.showRevocationMessage)
        })
    }

    // Mid-article ad: place it after an early paragraph of longer posts only
    const inlineAd = document.querySelector('[data-inline-ad]')
    if (inlineAd) {
        const article = document.querySelector('.blog-article-content')
        const paragraphs = article ? article.querySelectorAll(':scope > p') : []
        if (paragraphs.length >= 8) {
            paragraphs[Math.max(2, Math.floor(paragraphs.length / 3))].after(inlineAd)
            inlineAd.hidden = false
            // Only now mark it as an ad slot, so earlier push() calls skip it while hidden
            inlineAd.querySelector('.mh-ad__slot').classList.add('adsbygoogle')
            ;(window.adsbygoogle = window.adsbygoogle || []).push({})
        } else {
            inlineAd.remove()
        }
    }

    // Sidebar ad: only on desktop widths, where the sidebar is wide enough for 300x250
    const sidebarAd = document.querySelector('[data-sidebar-ad]')
    if (sidebarAd) {
        if (window.matchMedia('(min-width: 1024px)').matches) {
            sidebarAd.hidden = false
            sidebarAd.querySelector('.mh-ad__slot').classList.add('adsbygoogle')
            ;(window.adsbygoogle = window.adsbygoogle || []).push({})
        } else {
            sidebarAd.remove()
        }
    }

    // Reveal elements as they scroll into view
    const items = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
        items.forEach(el => el.classList.add('is-visible'))
        return
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible')
                observer.unobserve(entry.target)
            }
        })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    items.forEach(el => observer.observe(el))
})()
