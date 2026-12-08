import React from 'react';

const FeaturedInfo = () => {
  return (
    <section className="featured-info">
      <h2>Why Choose Our Bunnies?</h2>
      <div className="features-grid">
        <div className="feature-card">
          <h3>Healthy & Happy</h3>
          <p>All our bunnies receive top-tier veterinary care and a strict diet.</p>
        </div>
        <div className="feature-card">
          <h3>Wide Variety</h3>
          <p>From Lionheads to Holland Lops, find the perfect breed for your family.</p>
        </div>
        <div className="feature-card">
          <h3>Starter Kits</h3>
          <p>We provide all the carrots and accessories you need to get started.</p>
        </div>
      </div>
    </section>
  );
};

export default FeaturedInfo;