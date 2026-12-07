import React from 'react';
import './HeroSection.css';

const HeroSection = ({ title, backgroundImage, imagePosition = 'center', accent }) => {
  const accentIndex = accent ? title.indexOf(accent) : -1;
  const renderedTitle =
    accent && accentIndex !== -1 ? (
      <>
        {title.slice(0, accentIndex)}
        <span className="hero-section__title-accent">{accent}</span>
        {title.slice(accentIndex + accent.length)}
      </>
    ) : (
      title
    );

  return (
    <section className="hero-section" aria-labelledby="page-hero-title">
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
          {renderedTitle}
        </h1>
      </div>
    </section>
  );
};

export default HeroSection;
