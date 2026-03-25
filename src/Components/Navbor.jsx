import React, { useState } from "react";
import styled from "styled-components";
import { FaBars, FaTimes, FaWhatsapp, FaCartArrowDown } from "react-icons/fa";

export const Navbor = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navitems = [
    { id: "home", label: "Home" },
    { id: "top-brand", label: "Top Brands" },
    { id: "new-arrivals", label: "New Arrivals" },
    { id: "men", label: "Men" },
    { id: "women", label: "Women" },
  ];

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <Wrapper>
      <nav className="container">
        <div className="logo-area">
          <img src="/the_aura1.png" alt="Logo" />
        </div>

        {/* Desktop Menu */}
        <ul className="nav_items">
          {navitems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ul>

        {/* Desktop Icons */}
        <div className="icons">
          <a href="#" className="whatsapp"><FaWhatsapp /></a>
          <FaCartArrowDown className="cart" />
        </div>

        {/* Hamburger */}
        <div className="hamburger" onClick={toggleSidebar}>
          <FaBars />
        </div>
      </nav>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="overlay" onClick={toggleSidebar}></div>
      )}

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        
        <div className="close-btn" onClick={toggleSidebar}>
          <FaTimes />
        </div>

        {/* Sidebar Icons */}
        <div className="sidebar-icons">
          <a href="#" className="whatsapp"><FaWhatsapp /></a>
          <FaCartArrowDown className="cart" />
        </div>

        <ul>
          {navitems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={toggleSidebar}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

     
    </Wrapper>
  );
};

const Wrapper = styled.section`

/* Navbar */
.container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 50px;
  height: 110px;
  background-color: white;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  position: relative;
  z-index: 200;
}

.logo-area img {
  height: 160px;
  width :190px;
}

/* Desktop Menu */
.nav_items {
position : relative ;
top : 10px ;
right : 180px ;
 
  display: flex;
  gap: 30px;
  list-style: none;
}

.nav_items li a {
  text-decoration: none;
  font-size: 24px;
  font-weight: bold;
  color: black;
}

.nav_items li a:hover {
  color: #ff6f61;
}

/* Desktop Icons */
.icons {
  display: flex;
  gap: 36px;
  font-size: 45px;
  align-items: center;
}

.icons .whatsapp {
position : relative ;
 top : 5px ;
  color: green;
}

.icons .cart {
  cursor: pointer;
}

.icons .cart:hover {
  color: #ff6f61;
}

/* Hamburger */
.hamburger {
  display: none;
  font-size: 28px;
  cursor: pointer;
}

/* Overlay */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.4);
  z-index: 150;
}

/* Sidebar */
.sidebar {
  position: fixed;
  top: 0;
  right: -260px;
  width: 260px;
  height: 100%;
  background: white;
  box-shadow: -2px 0 5px rgba(0,0,0,0.2);
  transition: 0.3s ease;
  padding-top: 100px;
  z-index: 200;
}

.sidebar.open {
  right: 0;
}

/* Close button */
.close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  font-size: 28px;
  cursor: pointer;
}

/* Sidebar Icons */
.sidebar-icons {
  display: flex;
  gap: 30px;
  padding: 0 20px;
  margin-bottom: 30px;
  font-size: 39px;
}

.sidebar-icons .whatsapp {
  color: green;
}

/* Sidebar Menu */
.sidebar ul {
  list-style: none;
  padding: 0 20px;
}

.sidebar ul li {
  margin-bottom: 25px;
}

.sidebar ul li a {
  text-decoration: none;
  font-size: 26px;
  font-weight: bold;
  padding : 20px ;
 
  color: black;
}

.sidebar ul li a:hover {
  color: #ff6f61;
}

/* Responsive */
@media (max-width: 768px) {

  .nav_items {
   display: none;
  }

  .icons {
  display: none; /* hide desktop icons */
  }

  .hamburger {
    display: block;
  }

  .container {
    padding: 0 20px;
  }


  .logo-area img {
    height: 120px;
    
  }

   .sidebar-icons {
   position : relative ;
   top : 400px ;
   right : 30px ;
  justify-content: center;
     
  }
    
}
`;

export default Navbor;