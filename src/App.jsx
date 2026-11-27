import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Fingerprint,
  GitBranch,
  LockKeyhole,
  Menu,
  ScanLine,
  ShieldCheck,
  Smartphone,
  TicketCheck,
  X,
  Zap,
} from 'lucide-react'
import {
  appConfig,
  isDownloadConfigured,
  isRepositoryConfigured,
} from './config'
import './App.css'

const currentYear = new Date().getFullYear()

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
  { label: 'Download', href: '#download' },
]

const features = [
  {
    icon: ScanLine,
    title: 'QR code scanning',
    description:
      'Scan tickets in seconds with a camera-first flow built for busy entrances.',
  },
  {
    icon: Zap,
    title: 'Fast validation',
    description:
      'Keep the line moving with a clear result as soon as a ticket is checked.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure authentication',
    description:
      'Give your team a secure sign-in before they start validating tickets.',
  },
  {
    icon: Fingerprint,
    title: 'Biometric login',
    description:
      'Get back into the app quickly using your device’s supported biometrics.',
  },
  {
    icon: CalendarDays,
    title: 'Event management',
    description:
      'Keep event access organized so staff can focus on the right guest list.',
  },
  {
    icon: BadgeCheck,
    title: 'Instant feedback',
    description:
      'See whether a ticket is accepted or needs attention without any guesswork.',
  },
]

const steps = [
  {
    icon: LockKeyhole,
    number: '01',
    title: 'Sign in securely',
    description:
      'Open Ticket Scanner and sign in to your event team account.',
  },
  {
    icon: ScanLine,
    number: '02',
    title: 'Scan the ticket',
    description:
      'Point your camera at the ticket’s QR code to check it in.',
  },
  {
    icon: CheckCircle2,
    number: '03',
    title: 'See the result',
    description:
      'Get clear validation feedback and welcome your next guest.',
  },
]

const previews = [
  { label: 'Home screen', number: '01' },
  { label: 'QR scanner', number: '02' },
  { label: 'Validation result', number: '03' },
]

function Brand({ light = false }) {
  return (
    <a
      className={`brand${light ? ' brand-light' : ''}`}
      href="#home"
      aria-label="Ticket Scanner home"
    >
      <img className="brand-mark" src="/ticket-scanner-icon.png" alt="" />
      <span className="brand-name">
        ticket<span>scan</span>
      </span>
    </a>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        if (window.matchMedia('(max-width: 680px)').matches) {
          menuButtonRef.current?.focus()
        }
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section[id]'))
    const visibleSections = new Map(sections.map((section) => [section, false]))
    const navigationSections = new Set(
      navigation.map((item) => item.href.slice(1)),
    )
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleSections.set(entry.target, entry.isIntersecting)
        })

        const currentSection = Array.from(visibleSections)
          .filter(([, isVisible]) => isVisible)
          .map(([section]) => section)
          .sort((first, second) => first.offsetTop - second.offsetTop)[0]

        setActiveSection(
          currentSection && navigationSections.has(currentSection.id)
            ? currentSection.id
            : '',
        )
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    if (window.matchMedia('(max-width: 680px)').matches) {
      window.requestAnimationFrame(() => menuButtonRef.current?.focus())
    }
  }

  return (
    <header className="site-header">
      <nav className="nav-shell container" aria-label="Main navigation">
        <Brand />
        <div
          className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}
          id="mobile-navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              className={`nav-link${activeSection === item.href.slice(1) ? ' nav-link-active' : ''}`}
              aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
              href={item.href}
              onClick={() => {
                setActiveSection(item.href.slice(1))
                closeMenu()
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            className="button button-small button-dark nav-cta"
            href="#download"
            onClick={() => {
              setActiveSection('download')
              closeMenu()
            }}
          >
            Get the app <ArrowUpRight size={15} />
          </a>
        </div>
        <button
          ref={menuButtonRef}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
    </header>
  )
}

function PhoneMockup() {
  return (
    <div
      className="hero-visual"
      role="img"
      aria-label="Illustration of the Ticket Scanner app running on an Android phone"
    >
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="visual-sparkle sparkle-one">✳</div>
      <div className="visual-sparkle sparkle-two">✦</div>
      <div className="hero-note">
        <span className="note-icon"><Check size={15} /></span>
        <span><strong>Good to go</strong><small>Ticket verified</small></span>
      </div>
      <div className="phone">
        <div className="phone-island" />
        <div className="phone-screen">
          <div className="phone-status"><span>9:41</span><span>●●●  ▰</span></div>
          <div className="phone-heading">
            <img className="phone-app-icon" src="/ticket-scanner-icon.png" alt="" />
            <div><strong>Good evening</strong><small>Ready to scan?</small></div>
            <span className="phone-avatar">JS</span>
          </div>
          <div className="event-card">
            <span className="event-label">TONIGHT’S EVENT</span>
            <strong>City Lights<br />Live Sessions</strong>
            <span className="event-meta"><CalendarDays size={12} /> May 24 · 7:30 PM</span>
          </div>
          <div className="scan-title">Quick check-in</div>
          <div className="scan-window">
            <div className="scan-corners">
              <i /><i /><i /><i />
              <div className="qr-pattern" aria-hidden="true">
                <span>▦</span>
              </div>
              <div className="scan-line" />
            </div>
            <span className="scan-caption">Align QR code within the frame</span>
          </div>
          <div className="phone-bottom">
            <span className="bottom-active"><ScanLine size={16} />Scan</span>
            <span><TicketCheck size={16} />Tickets</span>
            <span><CalendarDays size={16} />Events</span>
          </div>
        </div>
      </div>
      <div className="hero-stat">
        <span className="stat-icon"><Zap size={16} fill="currentColor" /></span>
        <span><strong>Instant</strong><small>ticket feedback</small></span>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-wash" />
      <div className="hero-layout container">
        <div className="hero-copy" data-reveal>
          <div className="eyebrow"><span className="eyebrow-dot" /> CHECK IN. MOVE ON.</div>
          <h1>Smart ticket<br />validation.<br /><span>Simplified.</span></h1>
          <p className="hero-description">
            Ticket Scanner is an Android application designed to make event
            ticket validation faster, easier and more reliable.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#download">
              Download for Android <ArrowRight size={17} />
            </a>
            <a className="button button-outline" href="#features">
              Explore features <ArrowDown size={16} />
            </a>
          </div>
          <div className="hero-footnote">
            <span className="android-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.1 8.2 5.7 5.8a.55.55 0 0 1 .95-.56l1.48 2.55a8.9 8.9 0 0 1 7.74 0l1.48-2.55a.55.55 0 1 1 .95.56l-1.4 2.42A7.1 7.1 0 0 1 20 14.1H4a7.1 7.1 0 0 1 3.1-5.9ZM8 11a.8.8 0 1 0 0 1.6A.8.8 0 0 0 8 11Zm8 0a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6ZM4 15h16v1.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 16.5V15Zm1 3.5h2v2a1 1 0 0 1-2 0v-2Zm12 0h2v2a1 1 0 0 1-2 0v-2ZM2 15h1v3a1 1 0 0 1-2 0v-2a1 1 0 0 1 1-1Zm20 0h1a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0v-3Z" />
              </svg>
            </span>
            <span>Made for Android <i /> Built for event teams</span>
          </div>
        </div>
        <PhoneMockup />
      </div>
      <div className="hero-bottom container">
        <span>LESS WAITING, MORE WELCOMING</span>
        <span className="hero-bottom-rule" />
        <a href="#features">A smoother entrance starts here <ArrowDown size={14} /></a>
      </div>
    </section>
  )
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`} data-reveal>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function Features() {
  return (
    <section className="section features-section" id="features">
      <div className="container">
        <SectionHeading
          eyebrow="THE DETAILS"
          title={<>Everything you need at<br className="desktop-break" /> the door.</>}
          description="A thoughtful toolkit for smooth, secure event check-ins—from the first scan to the last guest."
        />
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, description }, index) => (
            <article className="feature-card" data-reveal key={title} style={{ '--delay': `${index * 65}ms` }}>
              <span className="feature-icon"><Icon size={21} strokeWidth={1.8} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="section how-section" id="how-it-works">
      <div className="container">
        <SectionHeading
          eyebrow="THREE SIMPLE STEPS"
          title="From ticket to checked in."
          description="No complicated setup. Just a straightforward flow your team can pick up in moments."
          centered
        />
        <div className="steps-grid">
          {steps.map(({ icon: Icon, number, title, description }, index) => (
            <article className="step-card" data-reveal key={number} style={{ '--delay': `${index * 100}ms` }}>
              <div className="step-top">
                <span className="step-icon"><Icon size={22} strokeWidth={1.8} /></span>
                <span className="step-number">{number}</span>
                {index < steps.length - 1 && <span className="step-connector" />}
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function AppPreview() {
  return (
    <section className="section preview-section" id="preview">
      <div className="container">
        <SectionHeading
          eyebrow="A FIRST LOOK"
          title="Designed for the moment."
          description="A calm, focused interface that helps your team stay present with every guest."
          centered
        />
        <div className="preview-grid">
          {previews.map(({ label, number }, index) => (
            <article className="preview-card" data-reveal key={label} style={{ '--delay': `${index * 90}ms` }}>
              <div className="preview-device">
                <div className="preview-notch" />
                <div className="preview-placeholder">
                  <span className="placeholder-icon"><Smartphone size={20} /></span>
                  <strong>Screenshot placeholder</strong>
                  <span>Replace with the real<br />{label.toLowerCase()} screenshot</span>
                </div>
                <span className="preview-number">{number}</span>
              </div>
              <h3>{label}</h3>
              <p>Real app screenshot to be added</p>
            </article>
          ))}
        </div>
        <p className="preview-caption"><span className="caption-dot" /> Preview artwork is illustrative. Actual app screenshots will be added when supplied.</p>
      </div>
    </section>
  )
}

function AndroidIcon() {
  return (
    <span className="android-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M7.1 8.2 5.7 5.8a.55.55 0 0 1 .95-.56l1.48 2.55a8.9 8.9 0 0 1 7.74 0l1.48-2.55a.55.55 0 1 1 .95.56l-1.4 2.42A7.1 7.1 0 0 1 20 14.1H4a7.1 7.1 0 0 1 3.1-5.9ZM8 11a.8.8 0 1 0 0 1.6A.8.8 0 0 0 8 11Zm8 0a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6ZM4 15h16v1.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 16.5V15Z" />
      </svg>
    </span>
  )
}

function DownloadSection() {
  const configured = isDownloadConfigured()

  return (
    <section className="download-section" id="download">
      <div className="download-glow" />
      <div className="container download-layout">
        <div className="download-copy" data-reveal>
          <span className="download-eyebrow"><span /> YOUR NEXT EVENT, MADE EASIER</span>
          <h2>Ready to get<br />started?</h2>
          <p>Download Ticket Scanner for Android and experience a simpler approach to ticket validation.</p>
          <div className="download-actions">
            {configured ? (
              <a className="button button-light" href={appConfig.apkDownloadUrl}>
                <AndroidIcon /> Download APK <ArrowDown size={16} />
              </a>
            ) : (
              <button
                aria-describedby="download-status"
                className="button button-light button-disabled"
                disabled
                type="button"
              >
                <AndroidIcon /> Download APK <ArrowDown size={16} />
              </button>
            )}
            <a className="download-help" href="#install">
              Installation instructions <ChevronRight size={16} />
            </a>
          </div>
          {!configured && (
            <p className="download-status" id="download-status" role="status">
              The APK isn’t available yet. This button will activate when a valid GitHub release link is set.
            </p>
          )}
        </div>
        <div className="download-info" data-reveal>
          <div className="download-info-head">
            <span className="download-info-icon">
              <img src="/ticket-scanner-icon.png" alt="" />
            </span>
            <span><strong>Ticket Scanner</strong><small>Android application</small></span>
            <span className="download-info-badge">ANDROID</span>
          </div>
          <div className="info-divider" />
          <dl className="release-details">
            <div><dt>Version</dt><dd>{appConfig.version}</dd></div>
            <div><dt>APK file size</dt><dd>{appConfig.fileSize}</dd></div>
            <div><dt>Minimum Android</dt><dd>{appConfig.minimumAndroid}</dd></div>
          </dl>
          <div className="download-card-foot">
            <span className={`release-indicator${configured ? ' release-ready' : ''}`} />
            {configured ? 'Release link configured' : 'Release details coming soon'}
          </div>
        </div>
      </div>
    </section>
  )
}

function InstallationInstructions() {
  return (
    <section className="install-section" id="install">
      <div className="container install-layout">
        <div>
          <span className="section-eyebrow">GET SET UP</span>
          <h2>Installation, made simple.</h2>
          <p className="install-intro">Once an APK release is available, install it in a few quick steps.</p>
        </div>
        <ol className="install-list">
          <li><span>1</span><p>Download the APK from the release link above.</p></li>
          <li><span>2</span><p>Open the downloaded file on your Android device.</p></li>
          <li><span>3</span><p>Follow Android’s prompts to complete installation.</p></li>
        </ol>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-layout">
        <div className="about-mark" data-reveal aria-hidden="true">
          <img className="about-brand-icon" src="/ticket-scanner-icon.png" alt="" />
          <span className="about-mark-caption">A BETTER WAY IN</span>
          <span className="about-decoration decoration-a">✳</span>
          <span className="about-decoration decoration-b">✦</span>
        </div>
        <div className="about-copy" data-reveal>
          <span className="section-eyebrow">WHY TICKET SCANNER</span>
          <h2>Great events start<br />at the entrance.</h2>
          <p>
            Long queues and uncertain check-ins can take the shine off an
            otherwise great event. Ticket Scanner helps event teams validate
            tickets with a simple scan and clear feedback—so every arrival feels
            like a welcome.
          </p>
          <a className="text-link" href="#how-it-works">See how it works <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Brand light />
          <p>Less waiting at the door.<br />More time for the moments that matter.</p>
        </div>
        <div className="footer-nav-wrap">
          <span className="footer-label">EXPLORE</span>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
          </nav>
        </div>
        {isRepositoryConfigured() ? (
          <a className="github-link" href={appConfig.repositoryUrl} target="_blank" rel="noopener noreferrer">
            <GitBranch size={17} /> GitHub <ArrowUpRight size={14} />
          </a>
        ) : (
          <span className="github-link github-link-unavailable">
            <GitBranch size={17} /> GitHub repository coming soon
          </span>
        )}
      </div>
      <div className="container footer-bottom">
        <span>© {currentYear} Ticket Scanner. All rights reserved.</span>
        <a href="#home">Made for smoother check-ins <ArrowUpRight size={13} /></a>
      </div>
    </footer>
  )
}

function App() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <AppPreview />
        <DownloadSection />
        <InstallationInstructions />
        <About />
      </main>
      <Footer />
    </>
  )
}

export default App
