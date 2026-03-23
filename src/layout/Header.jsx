// import React from "react";
// import { NavLink } from "react-router-dom";

// const Header = () => {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
//       <div className="container">

//         <NavLink className="navbar-brand fw-bold text-primary" to="/">
//           BlogApp
//         </NavLink>

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>


//         <div className="collapse navbar-collapse" id="navbarNav">
//           <ul className="navbar-nav ms-auto">

//             <li className="nav-item">
//               <NavLink className="nav-link text-dark" to="/">Home</NavLink>
//             </li>

//             <li className="nav-item">
//               <NavLink className="nav-link text-dark" to="/blog">Blog</NavLink>
//             </li>

//             <li className="nav-item">
//               <NavLink className="nav-link text-dark" to="/about">About</NavLink>
//             </li>

//             <li className="nav-item">
//               <NavLink className="nav-link text-dark" to="/contact">Contact</NavLink>
//             </li>


//             <li className="nav-item ms-lg-3">
//               <NavLink className="btn btn-primary px-4" to="/login">
//                 Login
//               </NavLink>
//             </li>

//           </ul>
//         </div>

//       </div>
//     </nav>
//   );
// };

// export default Header;

import React from "react";
import { NavLink } from "react-router-dom";
// import "./index.css";

function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <h2 className="logo">MyBlog</h2>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/bloglist">Articles</NavLink>
          <NavLink to="/aboutus">About</NavLink>
          <NavLink to="/createblog">Add a Blog</NavLink>

        </nav>
      </div>
    </header>
  );
}

export default Header;