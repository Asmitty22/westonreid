'use client';

import { useEffect } from 'react';
import styles from './styles/Home.module.css';
import Link from 'next/link';

export default function Home() {
  useEffect(() => {
    import('aos').then((AOS) => {
      AOS.init();
    });
  }, []);

  return (
    <main>
      {/* Hero */}
      <div className={styles.firstContainer}>
        <div className={styles.westonBackground}></div>
        <div className={styles.firstContent}>
          <div>
            <h1 className={styles.firstH}>
              WestonReid, Excellence in Medical Financing and Pre Settlement Loans
            </h1>
            <p className={styles.firstP}>
              At WestonReid we collaborate with legal professionals and healthcare providers to
              optimize the efficiency of patient care, offering excellent value and empowering
              individuals to maximize their compensation in personal injury cases.
            </p>
            <div className={styles.forms}>
              <Link href="/presettlement">
                <button>Pre Settlement Loans</button>
              </Link>
              <Link href="/medicalservicing">
                <button>Medical Financing</button>
              </Link>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src="/images/caseSmall.png" className={styles.suitcase} alt="Case" />
          </div>
        </div>
      </div>

      <br />

      {/* Pre Settlement Section */}
      <div className={styles.qualityCare}>
        <h2 className={styles.qualityh2} style={{ marginTop: '10px' }}>
          Pre Settlement Loans
        </h2>
        <br />
        <div className={styles.ExamplesGrid}>
          <div
            className={styles.example}
            data-aos="fade-left"
            data-aos-easing="linear"
            data-aos-duration="650"
          >
            <img src="/images/dollarsicon.svg" style={{ margin: 'auto' }} alt="Competitive Rates" />
            <h3>Competitive Rates</h3>
            <p>
              Our rates are always competitive, and the application is free. When your case resolves
              if there are no funds to disburse for any reason, you owe nothing.
            </p>
          </div>
          <div
            className={styles.example}
            data-aos="fade-left"
            data-aos-easing="linear"
            data-aos-duration="950"
          >
            <img src="/images/globeIcon.svg" style={{ margin: 'auto' }} alt="Quick Turnaround" />
            <h3>Quick Turnaround</h3>
            <p>
              The application process is easy! Applications are processed quickly so you know right
              away how much of your money you&apos;ll get access to.
            </p>
          </div>
        </div>
        <br />
        <div
          data-aos="fade-up"
          data-aos-easing="linear"
          data-aos-duration="950"
          style={{ textAlign: 'center' }}
        >
          <Link href="/presettlement">
            <button className={styles.presettle}>Apply Now</button>
          </Link>
        </div>
      </div>

      <br />

      {/* Section Grids */}
      <div className={styles.sectionGrids}>
        <div
          className={styles.gridImg}
          data-aos="fade-right"
          data-aos-easing="linear"
          data-aos-duration="750"
        >
          <img src="/images/ListItemsSmall.png" className={styles.listitem} alt="List" />
        </div>
        <div
          className={styles.gridText}
          data-aos="fade-left"
          data-aos-easing="linear"
          data-aos-duration="750"
        >
          <h2 className={styles.gridsh2}>
            Your Respected &amp; Reliable Partner For Your Personal Injury Practice
          </h2>
          <p className={styles.gridsp}>
            We&apos;ve Built A Network Of The Finest Physicians And Tech-Forward Solutions To Save
            You Time, Effort And Uncertainty, Resulting In The Best Settlements For Your Clients And
            Long-Term Growth For Your Law Firm.
          </p>
          <p className={styles.provider}>Attorney Solutions</p>
        </div>
        <div
          className={`${styles.gridText} ${styles.item3}`}
          data-aos="fade-right"
          data-aos-easing="linear"
          data-aos-duration="750"
        >
          <h2 className={styles.gridsh2}>
            We&apos;re Experts In Medical Financing And Customer Service.
          </h2>
          <p className={styles.gridsp}>
            We&apos;ve Built A Network Of The Finest Physicians And Tech-Forward Solutions To Save
            You Time, Effort And Uncertainty, Resulting In The Best Settlements For Your Clients And
            Long-Term Growth For Your Law Firm.
          </p>
          <p className={styles.provider}>Provider Solutions</p>
        </div>
        <div
          className={`${styles.gridImg} ${styles.item4}`}
          data-aos="fade-left"
          data-aos-easing="linear"
          data-aos-duration="750"
        >
          <img src="/images/ThumbsSmall.png" className={styles.thumbs} alt="Thumbs Up" />
        </div>
        <div
          className={styles.gridImg}
          data-aos="fade-right"
          data-aos-easing="linear"
          data-aos-duration="750"
        >
          <img src="/images/TieSmall.png" className={styles.tie} alt="Tie" />
        </div>
        <div
          className={styles.gridText}
          data-aos="fade-left"
          data-aos-easing="linear"
          data-aos-duration="750"
        >
          <h2 className={styles.gridsh2}>
            Learn Viewpoints, Lessons Learned And Tips From Experts In Several Fields
          </h2>
          <p className={styles.gridsp}>
            Learn Viewpoints, Lessons Learned And Tips From Experts In Legal, Healthcare, Insurance
            And Financial Services
          </p>
          <p className={styles.provider}>Expert Corner</p>
        </div>
      </div>

      <br />

      {/* Call Now */}
      <div className={styles.callnow} id="contactinfo">
        <div style={{ textAlign: 'center' }}>
          <img src="/images/westonWhite.png" alt="WestonReid" />
        </div>
        <div style={{ textAlign: 'center' }}>
          <a href="tel:9495193755">
            <button className={styles.presettle} style={{ marginTop: '10px', marginBottom: '10px' }}>
              Call Now
            </button>
          </a>
          <h2>184 Technology Drive, Ste 200 Irvine, CA 92618</h2>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.topNav}>
          <div className={styles.footercontainer}>
            <div className={styles.westonFooter}>
              <img src="/images/westonLogoSmall.png" alt="WestonReid Logo" />
            </div>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/presettlement">Legal Funding</Link></li>
              <li><Link href="/medicalservicing">Medical Lead Servicing</Link></li>
              <li><a href="mailto:info@westonreid.com">Contact Us</a></li>
              <li><Link href="/login">Login</Link></li>
            </ul>
          </div>
        </div>
        <div style={{ textAlign: 'center', margin: '0px' }}>
          <p>All Rights Reserved © westonreid.com 2025</p>
        </div>
      </div>

      {/* Background radials */}
      <div className={styles.radialBlue}></div>
      <div className={styles.radialBlue2}></div>
      <div className={styles.radialGreen}></div>
      <div className={styles.radialGreen2}></div>
      <div className={styles.radialGreen3}></div>
    </main>
  );
}
