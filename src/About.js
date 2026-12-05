import React from 'react';

export const About = ({ marioAndAdrianA, marioAndAdrianB }) => {
  return (
    <section id="about" className="about-section">
      <div className="about-text-placeholder">
        <p>Little Lemon</p>
        <p>Chicago</p>
        <p>Welcome to Little Lemon! Where we bring our authentic Mediterranian cuisine now to the East Coast. It is our goal to create a unique but family-like atmosphere from our staff to the food delivered right to your table. Vistors can expect to experience the very best Mediterranian flavors in a cool costal environment. </p>
      </div>
      <div className="about-image-placeholder">
        <img src={marioAndAdrianA} alt="Mario and Adrian" className="image-placeholder-box" />
        <img src={marioAndAdrianB} alt="Mario and Adrian" className="image-placeholder-box" />
      </div>
    </section>
  );
};