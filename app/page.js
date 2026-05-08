'use client';

import { useEffect, useState } from 'react';
import s from './styles/Home.module.css';
import Link from 'next/link';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    import('aos').then((AOS) => {
      AOS.init({ duration: 700, once: true, offset: 60 });
    });
  }, []);

  return (
    <main>
      {/* ── NAV ── */}
      <nav className={s.nav}>
        <div className={s.navInner}>
          <Link href="/" className={s.logoMark}>
            <span className={s.logoW}>Weston</span>
            <span className={s.logoR}>Reid</span>
            <span className={s.logoDot} />
          </Link>

          <button className={s.burger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>

          <div className={`${s.navRight} ${menuOpen ? s.navRightOpen : ''}`}>
            <Link href="/" className={s.navLink} onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/presettlement" className={s.navLink} onClick={() => setMenuOpen(false)}>Legal Funding</Link>
            <Link href="/medicalservicing" className={s.navLink} onClick={() => setMenuOpen(false)}>Medical Financing</Link>
            <a href="mailto:info@westonreid.com" className={s.navLink} onClick={() => setMenuOpen(false)}>Contact</a>
            <Link href="/login" className={s.navContact} onClick={() => setMenuOpen(false)}>Client Login</Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className={s.hero}>
        <div className={s.heroAccent} />

        <div className={s.heroInner}>
          <div className={s.heroLabel} data-aos="fade-up">
            Medical Financing &amp; Legal Funding
          </div>

          <h1 className={s.heroH1} data-aos="fade-up" data-aos-delay="80">
            Excellence in{' '}
            <em>Medical Financing</em>{' '}
            &amp; Pre&#8209;Settlement Loans
          </h1>

          <p className={s.heroDesc} data-aos="fade-up" data-aos-delay="160">
            We collaborate with legal professionals and healthcare providers to
            optimize the efficiency of patient care, offering excellent value and empowering
            individuals to maximize their compensation in personal injury cases.
          </p>

          <div className={s.heroCtas} data-aos="fade-up" data-aos-delay="240">
            <Link href="/presettlement">
              <button className={s.btnSolid}>
                Pre-Settlement Loans
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </Link>
            <Link href="/medicalservicing">
              <button className={s.btnOutline}>Medical Financing</button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div className={s.divider}><div className={s.dividerLine} /></div>

      {/* ── PRE-SETTLEMENT SERVICES ── */}
      <section className={s.services}>
        <div className={s.servicesHeader}>
          <div className={s.sectionLabel} data-aos="fade-up">Pre-Settlement Loans</div>
          <h2 className={s.sectionH2} data-aos="fade-up" data-aos-delay="80">
            Funding when you need it most
          </h2>
          <p className={s.sectionDesc} data-aos="fade-up" data-aos-delay="120">
            Fast, transparent, and risk-free legal funding designed to support
            plaintiffs throughout the personal injury claims process.
          </p>
        </div>

        <div className={s.serviceCards}>
          <div className={s.serviceCard} data-aos="fade-up" data-aos-delay="100">
            <div className={s.serviceNum}>01</div>
            <h3 className={s.serviceH3}>Competitive Rates</h3>
            <p className={s.serviceP}>
              Our rates are always competitive, and the application is free.
              When your case resolves, if there are no funds to disburse for
              any reason, you owe nothing.
            </p>
          </div>

          <div className={s.serviceCard} data-aos="fade-up" data-aos-delay="200">
            <div className={s.serviceNum}>02</div>
            <h3 className={s.serviceH3}>Quick Turnaround</h3>
            <p className={s.serviceP}>
              The application process is easy. Applications are processed
              quickly so you know right away how much of your money
              you&apos;ll get access to.
            </p>
          </div>
        </div>

        <div className={s.servicesCta} data-aos="fade-up" data-aos-delay="250">
          <Link href="/presettlement">
            <button className={s.btnSolid}>
              Apply Now
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </Link>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div className={s.divider}><div className={s.dividerLine} /></div>

      {/* ── NUMBERED SECTIONS ── */}
      <section className={s.sections}>
        {/* 01 — Attorney Solutions */}
        <div className={s.sectionRow} data-aos="fade-up">
          <div className={s.sectionNumber}>01</div>
          <div className={s.sectionBody}>
            <div className={s.sectionTag}>Attorney Solutions</div>
            <h3 className={s.sectionRowH3}>
              Your Respected &amp; Reliable Partner for Personal Injury Practice
            </h3>
            <p className={s.sectionRowP}>
              We&apos;ve built a network of the finest physicians and tech-forward
              solutions to save you time, effort and uncertainty, resulting in the
              best settlements for your clients and long-term growth for your law firm.
            </p>
          </div>
        </div>

        {/* 02 — Provider Solutions */}
        <div className={s.sectionRow} data-aos="fade-up">
          <div className={s.sectionNumber}>02</div>
          <div className={s.sectionBody}>
            <div className={s.sectionTag}>Provider Solutions</div>
            <h3 className={s.sectionRowH3}>
              Experts in Medical Financing &amp; Customer Service
            </h3>
            <p className={s.sectionRowP}>
              We&apos;ve built a network of the finest physicians and tech-forward
              solutions to save you time, effort and uncertainty, resulting in the
              best outcomes for patients and sustainable growth for your practice.
            </p>
          </div>
        </div>

        {/* 03 — Expert Corner */}
        <div className={s.sectionRow} data-aos="fade-up">
          <div className={s.sectionNumber}>03</div>
          <div className={s.sectionBody}>
            <div className={s.sectionTag}>Expert Corner</div>
            <h3 className={s.sectionRowH3}>
              Viewpoints, Lessons &amp; Tips from Industry Experts
            </h3>
            <p className={s.sectionRowP}>
              Learn viewpoints, lessons learned and tips from experts in legal,
              healthcare, insurance and financial services.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className={s.ctaBand} id="contactinfo">
        <div className={s.ctaInner}>
          <div className={s.ctaLogoMark} data-aos="fade-up">
            <span className={s.ctaLogoW}>Weston</span>
            <span className={s.ctaLogoR}>Reid</span>
            <span className={s.ctaLogoDot} />
          </div>

          <h2 className={s.ctaH2} data-aos="fade-up" data-aos-delay="80">
            Ready to get started?
          </h2>
          <p className={s.ctaP} data-aos="fade-up" data-aos-delay="120">
            Reach out today and discover how WestonReid can support your
            personal injury practice and patient care needs.
          </p>
          <div data-aos="fade-up" data-aos-delay="180">
            <a href="tel:9495193755">
              <button className={s.ctaPhone}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.12.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                (949) 519-3755
              </button>
            </a>
          </div>
          <p className={s.ctaAddress} data-aos="fade-up" data-aos-delay="220">
            184 Technology Drive, Ste 200 · Irvine, CA 92618
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={s.footer}>
        <div className={s.footerInner}>
          <div>
            <Link href="/" className={s.logoMark}>
              <span className={s.logoW}>Weston</span>
              <span className={s.logoR}>Reid</span>
              <span className={s.logoDot} />
            </Link>
            <p className={s.footerBrandDesc}>
              Collaborating with legal professionals and healthcare providers
              to optimize patient care and maximize compensation.
            </p>
            <div className={s.footerSocials}>
              <a href="#" className={s.socialLink} aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="#" className={s.socialLink} aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733-16zM4 20l6.768-6.768M13.232 10.768L20 4"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className={s.footerColTitle}>Navigation</h4>
            <div className={s.footerLinks}>
              <Link href="/" className={s.footerLink}>Home</Link>
              <Link href="/presettlement" className={s.footerLink}>Legal Funding</Link>
              <Link href="/medicalservicing" className={s.footerLink}>Medical Financing</Link>
              <Link href="/login" className={s.footerLink}>Client Login</Link>
            </div>
          </div>

          <div>
            <h4 className={s.footerColTitle}>Contact</h4>
            <div className={s.footerLinks}>
              <a href="mailto:info@westonreid.com" className={s.footerLink}>info@westonreid.com</a>
              <a href="tel:9495193755" className={s.footerLink}>(949) 519-3755</a>
              <span className={s.footerLink}>184 Technology Drive, Ste 200<br />Irvine, CA 92618</span>
            </div>
          </div>
        </div>

        <div className={s.footerBottom}>
          <p className={s.footerCopy}>© {new Date().getFullYear()} WestonReid. All rights reserved.</p>
          <p className={s.footerCopy}>Medical Financing & Pre-Settlement Loans</p>
        </div>
      </footer>
    </main>
  );
}
