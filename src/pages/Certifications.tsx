import { useState } from "react";
import { Award, Search, CheckCircle2, ExternalLink } from "lucide-react";
import { certifications } from "../data/cvData";
import type { Certification } from "../data/cvData";

import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";

type CategoryFilter = "all" | "aiMl" | "dev" | "data";

export default function Certifications() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [showOthers, setShowOthers] = useState(false);

  const handleFilterChange = (filter: CategoryFilter) => {
    setActiveFilter(filter);
    setShowOthers(false);
  };

  const getFilteredCerts = () => {
    return certifications.filter((cert) => {
      const matchesSearch = 
        cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.issuer.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === "all" || cert.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  };

  const getOtherCerts = () => {
    return certifications.filter((cert) => {
      const matchesSearch = 
        cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.issuer.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = cert.category !== "data";
      return matchesSearch && matchesFilter;
    });
  };

  const itemVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.4 } }
  };

  const renderCertCard = (cert: Certification, idx: number) => (
    <Card
      key={idx}
      variants={itemVariants}
      className="flex flex-col h-full overflow-hidden border border-border-line bg-bg-card rounded-2xl group transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20"
    >
      <div className="relative aspect-[4/3] w-full bg-bg-page overflow-hidden border-b border-border-line group/preview">
        <iframe
          src={`${cert.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
          className="w-full h-full border-none pointer-events-none select-none scale-[1.02]"
          title={cert.title}
          loading="lazy"
        />
        <a 
          href={cert.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 bg-black/40 opacity-0 group-hover/preview:opacity-100 flex items-center justify-center transition-opacity duration-300 cursor-pointer text-white font-medium text-xs gap-1.5 backdrop-blur-[2px]"
        >
          <span>View Full PDF</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <div className="p-5 flex flex-col justify-between flex-1 gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-mono-code font-bold uppercase tracking-wider text-primary">
              {cert.category === "aiMl" ? "AI & Machine Learning" : cert.category === "data" ? "Data Science" : "Software Engineering"}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-tag-bg text-text-sub border border-tag-border font-semibold">
              {cert.issuer}
            </span>
          </div>

          <h3 className="font-display font-semibold text-sm sm:text-base text-text-main leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {cert.title}
          </h3>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1.5 text-xs text-accent-emerald font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Verified Credentials</span>
            </div>
            {cert.code && (
              <span className="text-[10px] text-text-muted font-mono-code">
                Code: {cert.code}
              </span>
            )}
          </div>

          <a
            href={cert.verifiedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2 px-4 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all duration-300 bg-primary text-white hover:bg-primary-hover shadow-sm hover:shadow-md cursor-pointer"
          >
            <span>View Certificate Link</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </Card>
  );

  return (
    <PageContainer>
      <PageHeader
        icon={Award}
        tag="Credentials"
        title="Professional Certifications"
        description="A comprehensive catalog of standard technical courses and specialized AI/ML certificates."
      />

      <section className="flex flex-col md:flex-row gap-4 items-center justify-between max-w-4xl mx-auto p-4 rounded-2xl glass-card">
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search credentials..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-bg-page border border-border-line rounded-xl focus:outline-none focus:border-primary text-text-main transition-colors"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {[
            { id: "all", label: "All Credentials" },
            { id: "aiMl", label: "AI & ML" },
            { id: "dev", label: "Software & Web" },
            { id: "data", label: "Data Science" },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => handleFilterChange(filter.id as CategoryFilter)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer flex-1 md:flex-none ${
                activeFilter === filter.id
                  ? "bg-primary text-white shadow shadow-primary/20"
                  : "bg-bg-card hover:bg-border-line text-text-sub"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {getFilteredCerts().map((cert, idx) => renderCertCard(cert, idx))}
      </section>

      {activeFilter === "data" && !showOthers && (
        <div className="flex justify-center mt-12">
          <button
            onClick={() => setShowOthers(true)}
            className="px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-primary hover:bg-primary-hover shadow-lg hover:shadow-primary/25 transition-all duration-300 cursor-pointer hover:scale-[1.02] active:scale-95"
          >
            Show Other Certificates
          </button>
        </div>
      )}

      {activeFilter === "data" && showOthers && (
        <div className="space-y-8 mt-16">
          <div className="max-w-5xl mx-auto border-t border-border-line pt-8 text-left">
            <h3 className="text-lg sm:text-xl font-display font-bold text-text-main">
              All Other Certificates
            </h3>
            <p className="text-xs text-text-muted mt-1">
              Certifications in Software Engineering, AI, and Machine Learning
            </p>
          </div>
          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {getOtherCerts().map((cert, idx) => renderCertCard(cert, idx))}
          </section>
        </div>
      )}

      {getFilteredCerts().length === 0 && (!showOthers || getOtherCerts().length === 0) && (
        <div className="text-center py-10">
          <p className="text-text-muted">No certifications match your current filters or search.</p>
        </div>
      )}
    </PageContainer>
  );
}
