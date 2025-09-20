'use client';
import React from 'react';

const Home = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to My College</h2>
      <p className="mb-4">Empowering students to achieve excellence in education.</p>
      <img
        src="/college.jpg"
        alt="College Front"
        className="w-middle h-64 object-cover rounded shadow"
      />
    </div>
  );
};

export default Home;
