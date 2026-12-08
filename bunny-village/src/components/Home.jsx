import React from 'react';
import Header from './Header';
import Hero from './Hero';
import FeaturedInfo from './FeaturedInfo';
import Footer from './Footer';

const Home = () => {
  return (
    <div className="home-page">
      <Header />
      <main>
        <Hero />
        <FeaturedInfo />
      </main>
      <Footer />
    </div>
  );
};

export default Home;