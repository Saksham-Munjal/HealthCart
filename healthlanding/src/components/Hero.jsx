import React from 'react';

const Hero = () => (
  <section className="bg-gradient-to-r from-green-400 via-green-500 to-blue-500 text-white py-20 px-4">
    <div className="max-w-7xl mx-auto text-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
        Welcome to HealthyWeb
      </h1>
      <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
        Your one-stop shop for premium health and wellness products. Shop now and feel the difference!
      </p>
      <a
        href="/products"
        className="inline-block bg-white text-green-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition duration-300 shadow-lg"
      >
        Shop Now
      </a>
    </div>
  </section>
);

export default Hero;