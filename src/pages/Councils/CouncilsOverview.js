import React from 'react';
import HeroSection from '../../components/HeroSection/HeroSection';
import { CouncilPage, CouncilListCard } from './CouncilShared';
import {
  getDivisionCouncils,
  getTehsilCouncils,
  MEMBERS_PER_COUNCIL,
} from '../../config/councils';

const CouncilsOverview = () => {
  const divisionCount = getDivisionCouncils().length;
  const tehsilCount = getTehsilCouncils().length;

  return (
    <CouncilPage>
      <HeroSection
        title="BNWO Councils"
        accent="Councils"
        backgroundImage="/images/hero-councils.jpg"
        imagePosition="center 90%"
      />

      <section className="council-section">
        <div className="container">
          <div className="council-overview-block">
            <div className="council-section-heading">
              <span className="council-section-heading__kicker">Global network</span>
              <h2>International Councils</h2>
              <p>Councils connecting BNWO communities across cities, states and the world.</p>
            </div>
            <div className="council-grid council-grid--3">
              <CouncilListCard
                to="/councils/international/city"
                title="World City Councils"
                subtitle="Council activity in major cities"
                badge="Coming soon"
              />
              <CouncilListCard
                to="/councils/international/state"
                title="World Country Councils"
                subtitle="Council activity at state level"
              />
              <CouncilListCard
                to="/councils/international/world"
                title="World Councils"
                subtitle="Council activity across the world"
              />
            </div>
          </div>

          <div className="council-overview-block">
            <div className="council-section-heading">
              <span className="council-section-heading__kicker">Pakistan network</span>
              <h2>National Councils</h2>
              <p>Every division and every tehsil has its own council.</p>
            </div>
            <div className="council-grid council-grid--2">
              <CouncilListCard
                to="/councils/national/division"
                title="Divisional Councils"
                subtitle={`${divisionCount} councils across the divisions`}
                badge={`${MEMBERS_PER_COUNCIL} members each`}
              />
              <CouncilListCard
                to="/councils/national/district"
                title="District Councils"
                subtitle="District-level council activity"
                badge="Coming soon"
              />
              <CouncilListCard
                to="/councils/national/tehsil"
                title="Tehsil Councils"
                subtitle={`${tehsilCount} councils across the tehsils`}
                badge={`${MEMBERS_PER_COUNCIL} members each`}
              />
              <CouncilListCard
                to="/councils/national/union"
                title="Grassroots Councils"
                subtitle="Women and men councils at grassroots level"
                badge="Coming soon"
              />
            </div>

            <div className="council-grid council-grid--3 council-grid--tight">
              <CouncilListCard
                to="/councils/national/union/youth"
                title="Youth Councils"
                subtitle="Grassroots-level youth council activity"
                badge="Coming soon"
              />
              <CouncilListCard
                to="/councils/national/union/women"
                title="Women Councils"
                subtitle="Grassroots-level women council activity"
                badge="Coming soon"
              />
              <CouncilListCard
                to="/councils/national/union/men"
                title="Men's Councils"
                subtitle="Grassroots-level men council activity"
                badge="Coming soon"
              />
            </div>
          </div>
        </div>
      </section>
    </CouncilPage>
  );
};

export default CouncilsOverview;
