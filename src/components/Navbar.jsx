import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar container">
      <div className="navbar-logo">
        {/* Empty logo placeholder as per image, just centered links */}
      </div>
      
      <div className="navbar-links">
        <a href="#product">Product</a>
        <a href="#solutions">Solutions</a>
        <a href="#resources">Resources</a>
        <a href="#pricing">Pricing</a>
      </div>

      <div className="navbar-actions">
        <button className="btn btn-primary">
          Book a demo
          <ArrowUpRight size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
