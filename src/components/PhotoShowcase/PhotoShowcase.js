import React from 'react';
import './PhotoShowcase.css';

const PhotoShowcase = ({ kicker, title, subtitle, items = [], layout = 'feature' }) => {
  return (
    <section className={`photo-showcase photo-showcase--${layout}`}>
      <div className="container">
        <div className="section-title">
          {kicker ? <span className="section-kicker">{kicker}</span> : null}
          <h2>{title}</h2>
          <div className="underline"></div>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>

        <div className={`photo-showcase__grid photo-showcase__grid--${layout}`}>
          {items.map((item) => (
            <figure key={item.src} className="photo-showcase__item">
              <div className="photo-showcase__media">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="960"
                  style={{ objectPosition: item.position || 'center 30%' }}
                />
              </div>
              {item.caption ? (
                <figcaption className="photo-showcase__caption">{item.caption}</figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoShowcase;
