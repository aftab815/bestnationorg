import React from 'react';
import { governanceChain } from '../../data/siteData';

const AccountabilityChain = ({ intro }) => (
  <section className="parl-chain">
    <div className="container">
      <div className="section-title">
        <span className="section-kicker">Transparency Workflow</span>
        <h2>Accountability Chain</h2>
        <div className="underline"></div>
        <p>{intro}</p>
      </div>
      <div className="chain-flow">
        {governanceChain.map((item, i) => (
          <React.Fragment key={item.step}>
            <div className="chain-flow-item">
              <div className="chain-step-badge">Step 0{item.step}</div>
              <div className="chain-flow-icon">
                {item.logos && item.logos.length === 1 ? (
                  <img src={item.logos[0]} alt={item.title} className="chain-flow-logo" />
                ) : item.logos && item.logos.length > 1 ? (
                  <div className="chain-flow-logo-group">
                    {item.logos.map((logo, lIdx) => (
                      <img
                        key={lIdx}
                        src={logo}
                        alt={item.logoAlts?.[lIdx] || item.title}
                        className="chain-flow-logo-sub"
                      />
                    ))}
                  </div>
                ) : (
                  <i className={item.icon}></i>
                )}
              </div>
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </div>
            {i < governanceChain.length - 1 && (
              <div className="chain-flow-arrow">
                <i className="fas fa-chevron-right"></i>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  </section>
);

export default AccountabilityChain;
