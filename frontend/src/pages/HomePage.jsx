import { useEffect, useRef, useState } from 'react'
import { IoPhonePortraitOutline } from 'react-icons/io5'
import { TbBulb } from 'react-icons/tb'
import Navbar from '../components/Navbar'
import Antigravity from '../components/Antigravity'
import CircularGallery from '../components/CircularGallery.jsx'
import fiimg from '../assets/1_img.png'
import twimg from '../assets/2_img.png'
import thimg from '../assets/3_img.png'
import './HomePage.css'

const heroTitleLineOne = 'Find the best gadgets for every need'
const heroTitleLineTwo = 'at prices you can trust.'
const heroTitle = `${heroTitleLineOne}\n${heroTitleLineTwo}`
const heroBody =
  'Premium smartphones, honest deals, and everyday essentials brought together in one clean shopping experience.'

function GadgetSection1() {
  const ref = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add('s1-visible')
      },
      { threshold: 0.12 },
    )

    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section className="s1-section" ref={ref}>
      <div className="s1-container">
        <div className="s1-image-col">
          <div className="s1-img-wrap">
            <img src={fiimg} alt="Modern gadgets displayed with a premium visual look" />
          </div>
        </div>

        <div className="s1-content-col gadget-copy">
          <div className="gadget-copy__chips" aria-hidden="true">
            <span className="gadget-copy__chip gadget-copy__chip--accent">SMART</span>
            <span className="gadget-copy__chip">TECH</span>
            <span className="gadget-copy__chip">DAILY</span>
          </div>

          <p className="gadget-copy__eyebrow">Gadgets</p>
          <h2 className="gadget-copy__title">
            Everyday tech, shown in a way that feels premium and easy to browse.
          </h2>
          <p className="gadget-copy__description">
            Present phones, laptops, and smart devices with strong imagery and simple
            copy so customers instantly understand what is new, useful, and worth
            checking out.
          </p>

          <div className="gadget-copy__stats">
            <div className="gadget-copy__stat">
              <span>Latest drops</span>
              <strong>Fresh weekly</strong>
            </div>
            <div className="gadget-copy__stat">
              <span>Trusted brands</span>
              <strong>Top shelf only</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function GadgetSection2() {
  const ref = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add('s2-visible')
      },
      { threshold: 0.12 },
    )

    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section className="s2-section" ref={ref}>
      <div className="s2-container">
        <div className="s2-content-col gadget-copy">
          <div className="gadget-copy__chips" aria-hidden="true">
            <span className="gadget-copy__chip gadget-copy__chip--accent">POWER</span>
            <span className="gadget-copy__chip">AUDIO</span>
            <span className="gadget-copy__chip">CASES</span>
          </div>

          <p className="gadget-copy__eyebrow">Accessories</p>
          <h2 className="gadget-copy__title">
            Accessories that complete the setup without making the page feel cluttered.
          </h2>
          <p className="gadget-copy__description">
            Show chargers, earbuds, cases, cables, and practical add-ons in a calmer
            layout that still feels stylish, modern, and clearly connected to the store.
          </p>

          <div className="gadget-copy__stats">
            <div className="gadget-copy__stat">
              <span>Available in</span>
              <strong>Daily essentials</strong>
            </div>
            <div className="gadget-copy__stat">
              <span>Best for</span>
              <strong>Chargers, audio, cases</strong>
            </div>
          </div>
        </div>

        <div className="s2-image-col">
          <div className="s2-img-wrap">
            <img src={twimg} alt="Accessories presented in a clean lifestyle layout" />
          </div>
        </div>
      </div>
    </section>
  )
}

function GadgetSection3() {
  const ref = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add('s3-visible')
      },
      { threshold: 0.12 },
    )

    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section className="s3-section" ref={ref}>
      <div className="s3-container">
        <div className="s3-image-col">
          <div className="s3-img-wrap">
            <img src={thimg} alt="Repair service represented with a customer-trust visual" />
          </div>
        </div>

        <div className="s3-content-col gadget-copy">
          <div className="gadget-copy__chips" aria-hidden="true">
            <span className="gadget-copy__chip gadget-copy__chip--accent">CARE</span>
            <span className="gadget-copy__chip">FIX</span>
            <span className="gadget-copy__chip">FAST</span>
          </div>

          <p className="gadget-copy__eyebrow">Repairs</p>
          <h2 className="gadget-copy__title">
            Repair support that looks dependable before the customer even asks.
          </h2>
          <p className="gadget-copy__description">
            Use the page to build trust around screen fixes, battery replacement,
            diagnostics, and after-sales support with a visual section that feels clear
            and reassuring.
          </p>

          <div className="gadget-copy__stats">
            <div className="gadget-copy__stat">
              <span>Support for</span>
              <strong>Screens and batteries</strong>
            </div>
            <div className="gadget-copy__stat">
              <span>Walk-in help</span>
              <strong>Diagnostics and setup</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const HomePage = () => {
  const landingRef = useRef(null)
  const featureRef = useRef(null)
  const highlightRefs = useRef([])
  const [typedTitleCount, setTypedTitleCount] = useState(0)
  const [typedBody, setTypedBody] = useState('')
  const [showHeroMeta, setShowHeroMeta] = useState(false)
  const [featureProgress, setFeatureProgress] = useState(0)
  const [visibleReveals, setVisibleReveals] = useState([])
  const [visibleHighlights, setVisibleHighlights] = useState([])

  useEffect(() => {
    let titleIndex = 0
    let bodyIndex = 0
    let bodyTimeout
    let actionTimeout

    const titleTimer = window.setInterval(() => {
      titleIndex += 1
      setTypedTitleCount(titleIndex)

      if (titleIndex >= heroTitle.length) {
        window.clearInterval(titleTimer)

        bodyTimeout = window.setTimeout(() => {
          const bodyTimer = window.setInterval(() => {
            bodyIndex += 1
            setTypedBody(heroBody.slice(0, bodyIndex))

            if (bodyIndex >= heroBody.length) {
              window.clearInterval(bodyTimer)
              actionTimeout = window.setTimeout(() => {
                setShowHeroMeta(true)
              }, 180)
            }
          }, 26)
        }, 120)
      }
    }, 40)

    return () => {
      window.clearInterval(titleTimer)
      window.clearTimeout(bodyTimeout)
      window.clearTimeout(actionTimeout)
    }
  }, [])

  useEffect(() => {
    const updateProgress = () => {
      if (!featureRef.current) return

      const rect = featureRef.current.getBoundingClientRect()
      const viewportHeight = window.innerHeight || 1
      const total = rect.height - viewportHeight
      const travelled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1))
      const progress = total > 0 ? travelled / total : 0
      setFeatureProgress(progress)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll('[data-reveal-key]'))

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const key = entry.target.getAttribute('data-reveal-key')

          if (entry.isIntersecting && key) {
            setVisibleReveals(current => (current.includes(key) ? current : [...current, key]))
          }
        })
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -10% 0px',
      },
    )

    revealItems.forEach(item => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const index = Number(entry.target.getAttribute('data-highlight-index'))

          if (!Number.isNaN(index) && entry.isIntersecting) {
            setVisibleHighlights(current =>
              current.includes(index) ? current : [...current, index],
            )
          }
        })
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -12% 0px',
      },
    )

    highlightRefs.current.forEach(item => {
      if (item) observer.observe(item)
    })

    return () => observer.disconnect()
  }, [])

  const typedTitle = heroTitle.slice(0, typedTitleCount)
  const typedTitleLines = typedTitle.split('\n')
  const typedLineOne = typedTitleLines[0] ?? ''
  const typedLineTwo = typedTitle.includes('\n') ? typedTitleLines[1] ?? '' : ''
  const featureScale = 0.9216 + featureProgress * 0.0784
  const featureRadius = 30 - featureProgress * 14
  const featureCopyOffset = 54 - featureProgress * 54
  const featureCopyOpacity = Math.min(1, 0.18 + featureProgress * 1.3)
  const featureTranslateY = 18 - featureProgress * 18

  return (
    <main className="home-page">
      <section ref={landingRef} className="home-page__landing">
        <div className="home-page__noise" aria-hidden="true" />
        <div className="home-page__halo home-page__halo--left" aria-hidden="true" />
        <div className="home-page__halo home-page__halo--right" aria-hidden="true" />

        <div className="home-page__antigravity" aria-hidden="true">
          <Antigravity
            eventSource={landingRef}
            count={300}
            magnetRadius={6}
            ringRadius={7}
            waveSpeed={0.4}
            waveAmplitude={1}
            particleSize={1.5}
            lerpSpeed={0.05}
            color="#5227FF"
            autoAnimate
            particleVariance={1}
            rotationSpeed={0}
            depthFactor={1}
            pulseSpeed={3}
            particleShape="capsule"
            fieldStrength={10}
          />
        </div>

        <div className="home-page__inner">
          <div
            data-reveal-key="navbar"
            className={`home-page__reveal home-page__reveal--nav ${visibleReveals.includes('navbar') ? 'is-visible' : ''}`}
          >
            <Navbar />
          </div>

          <section
            data-reveal-key="hero"
            className={`home-page__hero home-page__reveal ${visibleReveals.includes('hero') ? 'is-visible' : ''}`}
          >
            <div className={`home-page__hero-brand ${showHeroMeta ? 'is-visible' : ''}`}>
              <span className="home-page__hero-brand-mark" aria-hidden="true">
                <span className="home-page__hero-brand-mark-arc" />
              </span>
              <span>Sameer Mobiles</span>
            </div>

            <h1 className="home-page__typed-title">
              <span className="home-page__typed-line">{typedLineOne}</span>
              <span className="home-page__typed-line home-page__typed-line--short">
                {typedLineTwo}
                <span className="home-page__cursor" aria-hidden="true" />
              </span>
            </h1>

            <p className="home-page__typed-body">
              {typedBody}
              {!showHeroMeta && typedTitleCount === heroTitle.length ? (
                <span className="home-page__cursor home-page__cursor--body" aria-hidden="true" />
              ) : null}
            </p>

            <div className={`home-page__hero-actions ${showHeroMeta ? 'is-visible' : ''}`}>
              <a href="/" className="home-page__cta home-page__cta--primary">
                <IoPhonePortraitOutline />
                Shop smartphones
              </a>
              <a href="/" className="home-page__cta home-page__cta--secondary">
                <TbBulb />
                View hot deals
              </a>
            </div>
          </section>
        </div>
      </section>

      <section ref={featureRef} className="home-page__feature-section">
        <div className="home-page__feature-sticky">
          <div
            data-reveal-key="feature"
            className={`home-page__feature-frame home-page__reveal ${visibleReveals.includes('feature') ? 'is-visible' : ''}`}
          >
            <div
              className="home-page__screen-card"
              style={{
                transform: `translate3d(0, ${featureTranslateY}px, 0) scale(${featureScale})`,
                borderRadius: `${featureRadius}px`,
              }}
            >
              <div className="home-page__screen-toolbar">
                <span />
                <span />
                <span />
              </div>
              <div className="home-page__screen-body">
                <div className="home-page__screen-glow" />
                <div className="home-page__screen-stack">
                  <div
                    className="home-page__screen-copy"
                    style={{
                      opacity: featureCopyOpacity,
                      transform: `translateY(${featureCopyOffset}px)`,
                    }}
                  >
                    <span className="home-page__screen-label">About Sameer Mobiles</span>
                    <h2>Your trusted neighborhood destination for smart tech choices.</h2>
                    <p>
                      Sameer Mobiles brings together the latest phones, laptops,
                      accessories, and dependable repair support with honest pricing,
                      friendly guidance, and a store experience built around long-term
                      trust.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-page__gallery-section">
        <div
          data-reveal-key="gallery"
          className={`home-page__gallery-shell home-page__reveal ${visibleReveals.includes('gallery') ? 'is-visible' : ''}`}
        >
          <CircularGallery
            bend={1}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollSpeed={2}
            scrollEase={0.05}
          />
        </div>
      </section>

      <section className="section-section">
        <GadgetSection1 />
        <GadgetSection2 />
        <GadgetSection3 />
      </section>
    </main>
  )
}

export default HomePage
