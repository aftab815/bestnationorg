import React from 'react';
import './FounderCaption.css';

const FounderCaption = ({ people }) => (
  <figcaption className={`about-who-media-caption${people.length === 1 ? ' about-who-media-caption--single' : ''}`}>
    {people.map((person) => (
      <div className="about-who-media-person" key={`${person.name}-${person.role}`}>
        <span className="about-who-media-name">{person.name}</span>
        <span className="about-who-media-role">{person.role}</span>
        {person.organization ? (
          <span className="about-who-media-org">{person.organization}</span>
        ) : null}
      </div>
    ))}
  </figcaption>
);

export default FounderCaption;
