import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Container from "./ui/Container";
import StatRow from "./ui/StatRow";
import styles from "../styles/Hero.module.scss";

const heroStats = [
  { value: "13+", label: "Years in Tanzania" },
  { value: "1,210+", label: "Employees" },
  { value: "3", label: "Divisions" },
];

const quickLinks = [
  { title: "Mining & Construction", link: "/operations" },
  { title: "Exploration Drilling", link: "/exploration-drilling" },
  { title: "Safety & OHSEQ", link: "/safety" },
];

const Hero = () => {
  const videoRef = useRef(null);

  // Respect users who ask the OS for reduced motion: keep the poster frame only.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !window.matchMedia) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (query.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };
    apply();
    query.addEventListener?.("change", apply);
    return () => query.removeEventListener?.("change", apply);
  }, []);

  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={styles.media} aria-hidden="true">
        <video
          ref={videoRef}
          className={styles.video}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/videos/hero-poster.jpg"
        >
          <source
            src="/videos/hero-mobile.mp4"
            type="video/mp4"
            media="(max-width: 640px) and (orientation: portrait)"
          />
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className={styles.overlay} />
      </div>

      <Container className={styles.inner}>
        <div className={styles.textCol}>
          <p className={styles.kicker}>Est. 2012 · Tanzania</p>
          <h1 className={styles.title}>
            Integrated mining, drilling &amp; construction services.
          </h1>
          <p className={styles.description}>
            Amazon Mineworks covers the full construction spectrum across three
            operating divisions — Building Construction, Civil Engineering, and
            Roads &amp; Earthworks — delivered to international mining-house
            standards.
          </p>
          <div className={styles.actions}>
            <Link to="/services" className={styles.primaryAction}>
              <span>Our Services</span>
              <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </Link>
            <Link to="/contact-us" className={styles.secondaryAction}>
              Contact Us
            </Link>
          </div>

          <ul className={styles.quickLinks}>
            {quickLinks.map((item) => (
              <li key={item.title}>
                <Link to={item.link}>
                  <span>{item.title}</span>
                  <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <StatRow stats={heroStats} light className={styles.stats} />
      </Container>
    </section>
  );
};

export default Hero;
