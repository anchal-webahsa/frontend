// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";

// const Navbar = () => {
//   const [hideHeader, setHideHeader] = useState(false);
//   const [showSearch, setShowSearch] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [suggestions, setSuggestions] = useState([]);

//   const router = useRouter();
//   const pathname = usePathname();

//   // Hide header on scroll
//   useEffect(() => {
//     const handleScroll = () => {
//       setHideHeader(window.scrollY > 10);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Search suggestions
//   useEffect(() => {
//     if (searchQuery.length === 0) {
//       setSuggestions([]);
//       return;
//     }

//     const allItems = [
//       { label: "Web Exploitation", path: "/web-exploitation" },
//       { label: "OSCP Simulation", path: "/oscp-style-exercise" },
//       { label: "Linux Privilege Escalation", path: "/linux-priv-esc" },
//       { label: "Upcoming Challenges", path: "/upcoming-challenges" },
//       { label: "Leaderboard", path: "/leaderboard" },
//       { label: "Testimonial", path: "/testimonial" },
//       { label: "Training Path", path: "/training-path" },
//       { label: "Gallery", path: "/gallery" },
//       { label: "FAQ", path: "/faq" },
//     ];

//     const filtered = allItems.filter((item) =>
//       item.label.toLowerCase().includes(searchQuery.toLowerCase())
//     );

//     setSuggestions(filtered);
//   }, [searchQuery]);

//   // Escape key closes search
//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.key === "Escape") {
//         setShowSearch(false);
//         setSearchQuery("");
//         setSuggestions([]);
//       }
//     };

//     if (showSearch) {
//       document.body.style.overflow = "hidden";
//       window.addEventListener("keydown", handleKeyDown);
//     } else {
//       document.body.style.overflow = "auto";
//     }

//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [showSearch]);

//   return (
//     <>
//       <header
//         className={`header-1 ${hideHeader ? "hide" : ""}`}
//         style={{
//           position: "fixed",
//           top: hideHeader ? "-100px" : "0",
//           width: "100%",
//           zIndex: 1000,
//           transition: "top 0.3s ease-in-out",
//         }}
//       >
//         <div className="container-fluid">
//           <div className="mega-menu-wrapper">
//             <div className="header-main d-flex justify-content-between align-items-center">
//               {/* Left side: Logo + Menu */}
//               <div className="header-left d-flex align-items-center" style={{ flex: 1 }}>
//                 <div className="logo">
//                   <Link href="/" className="header-logo">
//                     <img
//                       src="/assets/img/logo/New_Logo.png"
//                       alt="CrackMeNow Logo"
//                       style={{
//                         maxHeight: "150px",
//                         width: "auto",
//                         verticalAlign: "middle",
//                         marginRight: "12px",
//                       }}
//                     />
//                   </Link>
//                 </div>

//                 {!showSearch && (
//                   <div className="mean__menu-wrapper">
//                     <div className="main-menu">
//                       <nav id="mobile-menu">
//                         <ul>
//                           <li><Link href="/">Home</Link></li>
//                           <li className="has-dropdown">
//                             <Link href="#">Learn</Link>
//                             <ul className="submenu">
//                               <li><Link href="/labs/1">Labs</Link></li>
//                               <li className="has-dropdown">
//                                 <Link href="#">Get Certified</Link>
//                                 <ul className="submenu">
//                                   <li><Link href="/OSCP_Certificate">OSCP</Link></li>
//                                 </ul>
//                               </li>
//                               <li><Link href="/oscp-style-exercise">OSCP Simulations</Link></li>
//                             </ul>
//                           </li>
//                           <li className="has-dropdown">
//                             <Link href="#">Competes</Link>
//                             <ul className="submenu">
//                               <li><Link href="/upcoming-challenges">Upcoming Challenges</Link></li>
//                               <li><Link href="/historical-challenges">Historical Challenges</Link></li>
//                               <li><Link href="/leaderboard">Leaderboard</Link></li>
//                             </ul>
//                           </li>
//                           <li className="has-dropdown">
//                             <Link href="#">OSCP Track</Link>
//                             <ul className="submenu">
//                               <li><Link href="/training-path">Training Path</Link></li>
//                               <li><Link href="/testimonial">Testimonial</Link></li>
//                               <li><Link href="/gallery">Gallery</Link></li>
//                               <li><Link href="/faq">FAQ</Link></li>
//                             </ul>
//                           </li>
//                           <li><Link href="/blank">Blog</Link></li>
//                         </ul>
//                       </nav>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Right side: Search + Buttons */}
//               <div className="header-right d-flex align-items-center" style={{ gap: "45px" }}>
//                 {!showSearch && (
//                   <button
//                     onClick={() => setShowSearch(true)}
//                     style={{
//                       background: "none",
//                       border: "none",
//                       cursor: "pointer",
//                       fontSize: "20px",
//                       color: "#e4e4e4ff",
//                     }}
//                   >
//                     <i className="fas fa-search"></i>
//                   </button>
//                 )}

//                 {/* Auth buttons (frontend only for now) */}
//                 <Link href="/login">
//                   <button
//                     style={{
//                       padding: "2px 16px",
//                       fontSize: "1rem",
//                       maxWidth: "120px",
//                       height: "32px",
//                       borderRadius: "4px",
//                       background: "#0FA30F",
//                       color: "#fff",
//                       border: "none",
//                       cursor: "pointer",
//                     }}
//                   >
//                     Log In
//                   </button>
//                 </Link>
//                 <Link href="/signup">
//                   <button
//                     className="glow-btn"
//                     style={{
//                       padding: "2px 16px",
//                       fontSize: "1rem",
//                       maxWidth: "140px",
//                       height: "32px",
//                       borderRadius: "4px",
//                       background: "#0FA30F",
//                       color: "#fff",
//                       border: "none",
//                       whiteSpace: "nowrap",
//                     }}
//                   >
//                     Join For Free
//                   </button>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Search Overlay */}
//       {showSearch && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100vw",
//             height: "100vh",
//             backgroundColor: "rgba(0, 0, 0, 0.9)",
//             zIndex: 99999,
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "center",
//             alignItems: "center",
//             padding: "40px 20px",
//             transition: "opacity 0.3s ease, transform 0.3s ease",
//             animation: "fadeSlideIn 0.3s ease-in-out",
//           }}
//         >
//           <style>
//             {`
//               @keyframes fadeSlideIn {
//                 0% {
//                   opacity: 0;
//                   transform: translateY(-20px);
//                 }
//                 100% {
//                   opacity: 1;
//                   transform: translateY(0);
//                 }
//               }
//             `}
//           </style>

//           <button
//             onClick={() => {
//               setShowSearch(false);
//               setSearchQuery("");
//               setSuggestions([]);
//             }}
//             style={{
//               position: "absolute",
//               top: "20px",
//               right: "30px",
//               fontSize: "28px",
//               background: "none",
//               color: "#fff",
//               border: "none",
//               cursor: "pointer",
//             }}
//           >
//             ❌
//           </button>

//           <input
//             type="text"
//             placeholder="Search CrackMeNow..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             autoFocus
//             style={{
//               width: "90%",
//               maxWidth: "600px",
//               padding: "16px 24px",
//               fontSize: "1.5rem",
//               borderRadius: "8px",
//               border: "none",
//               backgroundColor: "#fff",
//               color: "#000",
//               boxShadow: "0 0 10px rgba(255,255,255,0.3)",
//               outline: "none",
//               marginBottom: "30px",
//             }}
//           />

//           <ul style={{ width: "90%", maxWidth: "600px", listStyle: "none", padding: 0 }}>
//             {suggestions.map((item, idx) => (
//               <li key={idx} style={{ padding: "10px 16px" }}>
//                 <Link
//                   href={item.path}
//                   onClick={() => {
//                     setShowSearch(false);
//                     setSearchQuery("");
//                     setSuggestions([]);
//                   }}
//                   style={{
//                     fontSize: "1.2rem",
//                     color: "#fff",
//                     textDecoration: "none",
//                     display: "block",
//                     transition: "0.3s",
//                   }}
//                 >
//                   {item.label}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </>
//   );
// };

// export default Navbar;




"use client";

import React, { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <header className="fixed top-0 w-full z-50 bg-black bg-opacity-90 backdrop-blur-md border-b border-green-400/20 text-white shadow-lg shadow-green-400/10">
      <nav className="max-w-7xl mx-auto px-4 md:px-6">
        <ul className="flex items-center justify-center space-x-4 md:space-x-6 lg:space-x-10 py-3 md:py-5 uppercase font-bold text-xs md:text-sm tracking-wider">
          
          {/* Home */}
          <li>
            <Link
              href="/"
              className="relative group text-white hover:text-green-400 transition-colors duration-300"
            >
              Home
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-green-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>

          {/* Learn Dropdown */}
          <li
            className="relative"
            onMouseEnter={() => setActiveDropdown("learn")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="relative group text-white hover:text-green-400 transition-colors duration-300">
              Learn
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-green-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
            {activeDropdown === "learn" && (
              <ul className="absolute top-full left-0 mt-2 bg-black text-white shadow-lg border border-green-500 rounded-md w-48 z-50">
                <li>
                  <Link href="/labs" className="block px-4 py-2 hover:bg-green-600 hover:text-white transition-colors duration-200">
                    Labs
                  </Link>
                </li>
                <li>
                  <Link href="/OSCP_Certificate" className="block px-4 py-2 hover:bg-green-600 hover:text-white transition-colors duration-200">
                    Get Certified
                  </Link>
                </li>
                <li>
                  <Link href="/oscp-style-exercise" className="block px-4 py-2 hover:bg-green-600 hover:text-white transition-colors duration-200">
                    OSCP Simulations
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Competes Dropdown */}
          <li
            className="relative"
            onMouseEnter={() => setActiveDropdown("competes")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="relative group text-white hover:text-green-400 transition-colors duration-300">
              Competes
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-green-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
            {activeDropdown === "competes" && (
              <ul className="absolute top-full left-0 mt-2 bg-black text-white shadow-lg border border-green-500 rounded-md w-56 z-50">
                <li>
                  <Link href="/upcoming-challenges" className="block px-4 py-2 hover:bg-green-600 hover:text-white transition-colors duration-200">
                    Upcoming Challenges
                  </Link>
                </li>
                <li>
                  <Link href="/historical-challenges" className="block px-4 py-2 hover:bg-green-600 hover:text-white transition-colors duration-200">
                    Historical Challenges
                  </Link>
                </li>
                <li>
                  <Link href="/leaderboard" className="block px-4 py-2 hover:bg-green-600 hover:text-white transition-colors duration-200">
                    Leaderboard
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* OSCP Track Dropdown */}
          <li
            className="relative"
            onMouseEnter={() => setActiveDropdown("oscp")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="relative group text-white hover:text-green-400 transition-colors duration-300">
              OSCP Track
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-green-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
            {activeDropdown === "oscp" && (
              <ul className="absolute top-full left-0 mt-2 bg-black text-white shadow-lg border border-green-500 rounded-md w-48 z-50">
                <li>
                  <Link href="/training-path" className="block px-4 py-2 hover:bg-green-600 hover:text-white transition-colors duration-200">
                    Training Path
                  </Link>
                </li>
                <li>
                  <Link href="/testimonial" className="block px-4 py-2 hover:bg-green-600 hover:text-white transition-colors duration-200">
                    Testimonial
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="block px-4 py-2 hover:bg-green-600 hover:text-white transition-colors duration-200">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="block px-4 py-2 hover:bg-green-600 hover:text-white transition-colors duration-200">
                    FAQ
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Blog */}
          <li>
            <Link
              href="/blog"
              className="relative group text-white hover:text-green-400 transition-colors duration-300"
            >
              Blog
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-green-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
