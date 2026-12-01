import React from 'react';
import './HeroSection.css';

const HeroSection = ({
  title,
  backgroundImage,
  textPosition = 'bottom',
  imagePosition = 'center',
}) => {
  return (
    <section
      className={`hero-section hero-section--text-${textPosition}`}
      aria-labelledby="page-hero-title"
    >
      <div className="hero-section__media">
        <img
          src={backgroundImage}
          alt=""
          style={{ objectPosition: imagePosition }}
          fetchpriority="high"
          decoding="async"
        />
      </div>
      <div className="hero-section__overlay" aria-hidden="true"></div>
      <div className="hero-section__inner">
        <h1 id="page-hero-title" className="hero-section__title">
          {title}
        </h1>
      </div>
    </section>
  );
};

export default HeroSection;
