import React, { useState } from 'react';
import './Header.css';
import {
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaSearch,
  FaHome,
  FaStore,
  FaInfoCircle,
  FaSignInAlt,
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

const iceCreams = [
  'Vanilla Delight',
  'Chocolate Heaven',
  'Strawberry Swirl',
  'Mango Tango',
  'Cookies & Cream',
  'Mint Magic',
  'Caramel Crunch',
];

function Header() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredResults, setFilteredResults] = useState([]);
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim() === '') {
      setFilteredResults([]);
    } else {
      const filtered = iceCreams.filter((icecream) =>
        icecream.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredResults(filtered);
    }
  };

  const handleSearchClick = () => {
    if (searchTerm.trim() !== '') {
      navigate(`/Shopnow?search=${encodeURIComponent(searchTerm)}`);
      setFilteredResults([]);
    }
  };

  const handleItemClick = (item) => {
    setSearchTerm(item);
    navigate(`/Shopnow?search=${encodeURIComponent(item)}`);
    setFilteredResults([]);
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <span role="img" aria-label="icecream">🍦</span>
          <div className="logo-text">
            <h3>Scoopsy</h3>
          </div>
        </div>

        <div className="nav-links">
          <Link to="/Home"><FaHome /> Home</Link>
          <Link to="/Shopnow"><FaStore /> Shop</Link>
          <Link to="/YourCart"><FaShoppingCart /> Cart</Link>
          <Link to="/About"><FaInfoCircle /> About Us</Link>
          <Link to="/UserLogin"><FaSignInAlt /> Login</Link>
        </div>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <FaSearch className="search-icon" onClick={handleSearchClick} />
        </div>

        <div className="nav-icons">
          <div className="icon-with-badge">
            <FaHeart className="nav-icon" />
            <span className="badge">2</span>
          </div>
          <div className="icon-with-badge">
            <FaShoppingCart className="nav-icon" />
            <span className="badge">3</span>
          </div>
          <div className="icon-with-badge user">
            <FaUser className="nav-icon" />
          </div>
        </div>
      </nav>

      {filteredResults.length > 0 && (
        <div className="search-results">
          <ul>
            {filteredResults.map((item, idx) => (
              <li key={idx} onClick={() => handleItemClick(item)}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export default Header;
