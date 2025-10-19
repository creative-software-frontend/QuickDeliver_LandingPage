import React from 'react';
import Banner from '../../Components/Banner/Banner';
import ReviewSection from '../../Components/Review-Section/ReviewSection';
import ServicesSection from '../../Components/Services-Section/ServicesSection';
import HowItWorks from '../../Components/HowItWorks/HowItWorks';

const Home = () => {
  return (
    <>
      <Banner></Banner>
      <ReviewSection></ReviewSection>
      <ServicesSection></ServicesSection>
      <HowItWorks></HowItWorks>
    </>
  );
};

export default Home;
