import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Package } from "lucide-react";

const Hero = () => (
  <section className=" relative overflow-hidden">
    <div className=" bg-linear-to-br from-green-400 to-green-700 text-white py-28 px-6 text-center relative z-10">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight ">
        Elevate Your Wellness with
        <span className=" ml-2 text-yellow-300 drop-shadow-lg">HealthCart</span>
      </h1>
      <p className="text-lg md:text-2xl mt-6 opacity-90 max-w-2xl mx-auto">
        Your one-stop shop for premium health and wellness products. 
        <br />
        Shop now and feel the difference!
      </p>
      <div
        className="mt-10 flex justify-center gap-4 flex-wrap">
      <Link 
      to = "/products"
      className="flex items-center gap-2 bg-white text-green-700 px-8  py-3 rounded-full font-semibold text-lg shadow-md hover:bg-gray-100 transition"
      >
        Shop Now <ShoppingBag size={20} />
      </Link>

      
      <Link
  to="/bulk-order"
  className="flex items-center gap-2bg-transparent border-2 border-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-white hover:text-green-700 transition"
>
  <Package size={20} />
  Bulk Order
</Link>
    </div>
    </div>
    
  </section>
);

export default Hero;