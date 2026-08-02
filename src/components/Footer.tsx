import { Mail, Phone, MapPin, ArrowUp, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Github, Linkedin } from "./SocialIcons";
import { personalInfo } from "../data/cvData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-bg-card border-t border-border-line transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-2 cursor-pointer" onClick={handleLinkClick}>
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold shadow-md shadow-primary/20">
                KS
              </div>
              <span className="font-display font-bold text-lg text-text-main tracking-tight">
                {personalInfo.name}
              </span>
            </Link>
            <p className="text-text-sub text-sm max-w-sm">
              Full Stack Developer specializing in the MERN Stack and AI/ML applications. Passionate about building predictive models and intelligent software systems.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-bg-page border border-border-line text-text-sub hover:text-primary hover:scale-105 transition-all"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-bg-page border border-border-line text-text-sub hover:text-primary hover:scale-105 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-text-main tracking-wider uppercase mb-4">
              Navigation
            </h3>
            <ul className="space-y-2">
              {[
                { id: "", label: "Home" },
                { id: "about", label: "About" },
                { id: "experience", label: "Experience" },
                { id: "projects", label: "Projects" },
                { id: "skills", label: "Skills" },
                { id: "education", label: "Education" }
              ].map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/${item.id}`}
                    onClick={handleLinkClick}
                    className="text-text-sub hover:text-primary text-sm transition-colors text-left cursor-pointer"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-text-main tracking-wider uppercase mb-4">
              Get In Touch
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-text-sub text-sm">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a href={`mailto:${personalInfo.email}`} className="hover:text-primary break-all">
                  {personalInfo.email}
                </a>
              </li>
              <li className="flex items-center space-x-3 text-text-sub text-sm">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="hover:text-primary">
                  {personalInfo.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3 text-text-sub text-sm">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>{personalInfo.location}</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-border-line flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs text-center sm:text-left">
            &copy; {currentYear} {personalInfo.name}. All rights reserved. Crafted for Academic & Professional Excellence.
          </p>
          <div className="flex items-center space-x-4">
            <span className="text-xs text-text-muted flex items-center gap-1">
              Building the Future <Sparkles className="w-3 h-3 text-yellow-500" />
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-bg-page border border-border-line text-text-sub hover:bg-bg-card hover:text-primary shadow-sm hover:scale-110 transition-all cursor-pointer"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
