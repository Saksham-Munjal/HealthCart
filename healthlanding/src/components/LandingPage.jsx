import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getRole } from '../utils/auth';
import Hero from './Hero';
import Products from './Products';

const LandingPage = () => {
  const navigate = useNavigate();
  const role = getRole();

  if (!role) {
    navigate('/login');
    return null;
  }

  return (
    <div>
      <Hero />
      <Products />
    </div>
  );
};

export default LandingPage;