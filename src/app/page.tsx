import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to BusinessSite</h1>
      <p className="mb-6">
        We provide innovative business solutions to help you grow faster and smarter.
      </p>

      {/* Home Image */}
      <img
        src="/home.jpeg"
        alt="Business Growth"
        className="mx-auto rounded-lg shadow-md w-72 h-48 object-cover"
      />
    </div>
  );
};

export default HomePage;
