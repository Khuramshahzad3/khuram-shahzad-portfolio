import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navItems = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "certifications", label: "Certifications" },
    { id: "research", label: "Research" },
    { id: "achievements", label: "Achievements" },
    
    { id: "contact", label: "Contact" },
    { id: "resume-cv", label: "Resume/CV" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-nav shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div 
        className="absolute top-0 left-0 h-[3px] bg-primary transition-all duration-100" 
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          <Link 
            to="/" 
            onClick={handleNavClick} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold shadow-md shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
              KS
            </div>
          </Link> 

          <nav className="hidden xl:flex items-center space-x-2">
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                to={`/${item.id}`} 
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `px-3 py-1.5 text-sm font-medium transition-all duration-300 rounded-full cursor-pointer ${
                    isActive  
                      ? "bg-brand-primary-light text-primary font-semibold"
                      : "text-text-sub hover:text-primary nav-item-animate"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            
            <Link
              to="/contact"
              onClick={handleNavClick}
              className="hidden sm:inline-flex items-center justify-center cursor-pointer px-4 py-1.5 text-sm font-medium text-white rounded-full shadow-sm hover:shadow hover:scale-[1.02] active:scale-95 transition-all duration-300 btn-fill-up"
            >
              <span className="relative z-10">Let's Connect</span>
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2 rounded-lg text-text-sub hover:bg-bg-card transition-colors duration-200 cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {isOpen && (
        <div className="xl:hidden fixed inset-0 top-[60px] z-40 bg-bg-page/95 backdrop-blur-md transition-all duration-300">
          <div className="flex flex-col p-6 space-y-3 h-full overflow-y-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                to={`/${item.id}`}
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `flex items-center w-full px-4 py-3 rounded-xl text-left text-base font-medium transition-all ${
                    isActive
                      ? "bg-brand-primary-light text-primary font-semibold"
                      : "text-text-sub hover:bg-bg-card"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-4 border-t border-border-line">
              <Link
                to="/contact"
                onClick={handleNavClick}
                className="flex items-center justify-center w-full px-4 py-3 text-base font-medium text-white bg-primary hover:bg-primary-hover rounded-xl shadow transition-colors"
              >
                Let's Connect
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
