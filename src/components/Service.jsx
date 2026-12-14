import React from "react";
import { Link } from "react-router-dom";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import styles from "./../styles/Service.module.scss";

const capabilities = [
  {
    number: "01",
    link: "/exploration-drilling",
    title: "Exploration Drilling",
    description:
      "Diamond and RC drilling for mineral resource assessment and geological mapping.",
    image: "./images/image1.jpeg",
    featured: true,
  },
  {
    number: "02",
    link: "/mine-earthworks",
    title: "Mine Earthworks",
    description:
      "Excavation, grading, haul roads and rehabilitation for mine sites.",
    image: "./images/background.jpeg",
  },
  {
    number: "03",
    link: "/construction-works",
    title: "Construction Works",
    description:
      "Mining infrastructure and facilities, from site preparation to concrete and steel.",
    image: "./images/carousel3.jpeg",
  },
];

const Services = () => (
  <section className={styles.services}>
    <Container>
      <div className={styles.header}>
        <SectionHeading eyebrow="What We Do" title="Our Capabilities" />
        <Link to="/services" className={styles.headerLink}>
          <span>View All Services</span>
          <i className="bi bi-arrow-right" aria-hidden="true"></i>
        </Link>
      </div>

      <div className={styles.grid}>
        {capabilities.map((item, index) => (
          <Reveal
            as="div"
            key={item.number}
            delay={index * 60}
            className={item.featured ? styles.featuredCell : styles.cell}
          >
            <Link
              to={item.link}
              className={`${styles.card} ${item.featured ? styles.featured : ""}`}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <span className={styles.cardScrim} />
              <span className={styles.cardNumber}>{item.number}</span>
              <span className={styles.cardArrow}>
                <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
              </span>
              <span className={styles.cardBody}>
                <span className={styles.cardTitle}>{item.title}</span>
                <span className={styles.cardDescription}>{item.description}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Container>
  </section>
);

export default Services;
