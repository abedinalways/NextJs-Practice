import React from 'react';

const AboutPage = ({ params }) => {
  const { id } = params;
  return (
    <div>
      <h2>You can get: {id}</h2>
      
    </div>
  );
};

export default AboutPage;