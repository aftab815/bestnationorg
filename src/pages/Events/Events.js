import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ActionButton from '../../components/common/ActionButton';
import CTA from '../../components/CTA/CTA';
import HeroSection from '../../components/HeroSection/HeroSection';
import Newsletter from '../../components/Newsletter/Newsletter';
import { eventsData } from '../../data/siteData';
import './Events.css';

const eventsHeroImage =
  '/images/events-hero-new.jpg';

const Events = () => {
  const [filter, setFilter] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filtered = filter === 'all'
    ? eventsData
    : eventsData.filter((e) => e.status === filter);

  const lastFocusedRef = useRef(null);
  const closeModalButtonRef = useRef(null);

  useEffect(() => {
    if (!selectedEvent) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedEvent(null);
    };
    document.addEventListener('keydown', handleKeyDown);
    closeModalButtonRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      const trigger = lastFocusedRef.current;
      if (trigger && typeof trigger.focus === 'function') trigger.focus();
    };
  }, [selectedEvent]);

  const openEvent = (event) => {
    lastFocusedRef.current = document.activeElement;
    setSelectedEvent(event);
  };

  return (
    <div className="events-page">
      {/* ── Shared Page Hero ───────────────────────── */}
      <HeroSection
        title="BNWO Events"
        accent="Events"
        backgroundImage={eventsHeroImage}
        imagePosition="center"
      />

      {/* ── Events Section ────────────────────── */}
      <section className="events-section">
        <div className="container">
          {/* Filter Pills */}
          <div className="event-filters">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              <i className="fas fa-layer-group"></i> All Gatherings ({eventsData.length})
            </button>
            <button
              className={`filter-btn ${filter === 'upcoming' ? 'active' : ''}`}
              onClick={() => setFilter('upcoming')}
            >
              <i className="fas fa-clock"></i> Upcoming
            </button>
            <button
              className={`filter-btn ${filter === 'past' ? 'active' : ''}`}
              onClick={() => setFilter('past')}
            >
              <i className="fas fa-history"></i> Completed &amp; Highlights
            </button>
          </div>

          {/* Events Grid */}
          <div className="events-grid">
            {filtered.map((e) => (
              <div key={e.id} className="event-card">
                <div className="event-image">
                  <img src={e.image} alt={e.title} />
                  <span className={`event-status ${e.status}`}>
                    {e.status === 'upcoming' ? 'Upcoming' : 'Past Event'}
                  </span>
                </div>
                <div className="event-body">
                  <h3>{e.title}</h3>
                  <div className="event-details">
                    <div className="event-detail">
                      <i className="fas fa-calendar-alt"></i>
                      <span>{e.date}</span>
                    </div>
                    <div className="event-detail">
                      <i className="fas fa-clock"></i>
                      <span>{e.time}</span>
                    </div>
                    <div className="event-detail">
                      <i className="fas fa-map-marker-alt"></i>
                      <span>{e.location}</span>
                    </div>
                  </div>
                  <p>{e.description}</p>
                  <div className="event-actions">
                    <ActionButton
                      variant="secondary"
                      size="sm"
                      icon="fas fa-images"
                      iconPosition="left"
                      onClick={() => openEvent(e)}
                    >
                      View Event Details
                    </ActionButton>
                      {e.status === 'upcoming' && (
                      <ActionButton
                        to="/join"
                        variant="primary"
                        size="sm"
                        icon="fas fa-arrow-right"
                        className="event-reg-btn"
                      >
                        Register Now
                      </ActionButton>
                      )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Event Modal / Lightbox ───────────── */}
      {selectedEvent && createPortal(
        <div
          className="event-modal-backdrop"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="event-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-modal-title"
            onClick={(evt) => evt.stopPropagation()}
          >
            <button
              ref={closeModalButtonRef}
              type="button"
              className="modal-close-btn"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close event details"
            >
              <i className="fas fa-times" aria-hidden="true"></i>
            </button>
            <span className={`event-modal-status ${selectedEvent.status}`}>
              {selectedEvent.status === 'upcoming' ? 'Upcoming Session' : 'Past Event Record'}
            </span>
            <h3 id="event-modal-title">{selectedEvent.title}</h3>
            <div className="event-details">
              <div className="event-detail">
                <i className="fas fa-calendar-alt"></i>
                <span>{selectedEvent.date}</span>
              </div>
              <div className="event-detail">
                <i className="fas fa-clock"></i>
                <span>{selectedEvent.time}</span>
              </div>
              <div className="event-detail">
                <i className="fas fa-map-marker-alt"></i>
                <span>{selectedEvent.location}</span>
              </div>
            </div>
            <p>{selectedEvent.fullDescription || selectedEvent.description}</p>

            {selectedEvent.gallery && selectedEvent.gallery.length > 0 && (
              <div className="modal-gallery-sec">
                <h4><i className="fas fa-camera" aria-hidden="true"></i> Event Photo Gallery</h4>
                <div className="modal-gallery">
                  {selectedEvent.gallery.map((img, idx) => (
                    <div key={idx} className="gallery-item">
                      <img src={img} alt={`${selectedEvent.title} photo ${idx + 1}`} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}

      <CTA />
      <Newsletter />
    </div>
  );
};

export default Events;