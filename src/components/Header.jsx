import React from "react";
import './css/style.css';

const Header = () => {
  return (
    <header>
      <section className="container">
        <div className="logo">QUICK RIDE</div>
        <nav>
          <a href="#hero">Home</a>
          <a href="#inventory">Inventory</a>
        </nav>
      </section>
    </header>
  );
};

export default Header;
