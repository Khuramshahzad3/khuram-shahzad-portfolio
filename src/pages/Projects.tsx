import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderCode, ExternalLink, X, Check, ArrowRight, ShieldAlert, Settings, TrendingUp } from "lucide-react";
import { Github } from "../components/SocialIcons";
import { projects, type Project } from "../data/cvData";


import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Button from "../components/Button";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as any } }
  };

  return (
    <PageContainer>
      
      <PageHeader
        icon={FolderCode}
        tag="My Work"
        title="Web Apps & AI Deployments"
        description="Explore my core projects, featuring full-stack development, AI model integration, and cloud architectures."
      />

      
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Card
            key={project.id}
            variants={itemVariants}
            onClick={() => setSelectedProject(project)}
            className="group flex flex-col h-full !p-0 overflow-hidden"
          >
            
            <div className="h-44 w-full bg-gradient-to-br from-primary/10 to-accent-indigo/5 flex items-center justify-center p-6 border-b border-border-line relative">
              <span className="block font-display font-bold text-xl sm:text-2xl text-text-main group-hover:scale-105 transition-transform duration-300">
                {project.title}
              </span>
              <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full glass-card flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] font-mono-code font-semibold tracking-wider text-primary uppercase">
                  {project.subtitle}
                </span>
                <h3 className="font-display font-bold text-lg text-text-main group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-text-sub leading-relaxed font-light line-clamp-3">
                  {project.description}
                </p>
              </div>

              
              <div className="flex flex-wrap gap-1 pt-2">
                {project.technologies.slice(0, 4).map((tech, idx) => (
                  <Badge key={idx} label={tech} variant="neutral" />
                ))}
                {project.technologies.length > 4 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono-code bg-bg-card text-text-muted border border-border-line">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </section>

      
      <AnimatePresence>
        {selectedProject && (
          <>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
            />

            
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full sm:max-w-2xl bg-bg-page border-l border-border-line shadow-2xl z-50 overflow-y-auto flex flex-col"
            >
              
              <div className="sticky top-0 bg-bg-page/90 backdrop-blur border-b border-border-line px-6 py-4 flex items-center justify-between z-10">
                <div>
                  <h2 className="font-display font-bold text-xl text-text-main">
                    {selectedProject.title}
                  </h2>
                  <p className="text-xs text-primary font-mono-code uppercase font-semibold">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-lg hover:bg-bg-card text-text-sub transition-colors cursor-pointer"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              
              <div className="p-6 sm:p-8 space-y-8 flex-1">
                
                
                <div className="p-8 rounded-2xl bg-gradient-to-tr from-primary to-accent-indigo text-white text-center space-y-2">
                  <span className="text-sm font-mono-code opacity-85 uppercase tracking-wider">System Profile</span>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold">{selectedProject.title}</h3>
                  <p className="text-xs sm:text-sm text-blue-100 max-w-md mx-auto font-light">{selectedProject.description}</p>
                </div>

                
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-text-muted">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, idx) => (
                      <Badge key={idx} label={tech} variant="primary" />
                    ))}
                  </div>
                </div>

                
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-text-muted">
                    Key Features
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProject.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start space-x-2 text-xs sm:text-sm text-text-sub font-light"
                      >
                        <Check className="w-4 h-4 text-accent-emerald shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                
                <div className="space-y-6">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-text-muted border-b border-border-line pb-2">
                    Case Study & Engineering Breakdown
                  </h4>
                  
                  
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-600 shrink-0 border border-red-100">
                      <ShieldAlert className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <h5 className="text-sm font-bold text-text-main">The Challenge</h5>
                      <p className="text-xs sm:text-sm text-text-sub leading-relaxed font-light">
                        {selectedProject.challenges}
                      </p>
                    </div>
                  </div>

                  
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-tag-bg flex items-center justify-center text-primary shrink-0 border border-tag-border">
                      <Settings className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <h5 className="text-sm font-bold text-text-main">Our Architecture & Solution</h5>
                      <p className="text-xs sm:text-sm text-text-sub leading-relaxed font-light">
                        {selectedProject.solution}
                      </p>
                    </div>
                  </div>

                  
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-accent-emerald shrink-0 border border-emerald-100">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <h5 className="text-sm font-bold text-text-main">The Outcome & Results</h5>
                      <p className="text-xs sm:text-sm text-text-sub leading-relaxed font-light">
                        {selectedProject.results}
                      </p>
                    </div>
                  </div>
                </div>

                
                {selectedProject.futureImprovements && selectedProject.futureImprovements.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-text-muted">
                      Future Roadmap & Enhancements
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.futureImprovements.map((imp, idx) => (
                        <li
                          key={idx}
                          className="flex items-center space-x-2.5 text-xs sm:text-sm text-text-sub font-light"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>

              
              <div className="sticky bottom-0 bg-bg-card border-t border-border-line px-6 py-4 flex gap-4">
                <Button
                  href={selectedProject.github}
                  variant="secondary"
                  className="flex-1 rounded-xl !py-2.5"
                >
                  <Github className="w-4 h-4" /> GitHub Repository
                </Button>
                <Button
                  href={selectedProject.demo}
                  variant="primary"
                  className="flex-1 rounded-xl !py-2.5"
                >
                  <ExternalLink className="w-4 h-4" /> Visit Live Site
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageContainer>
  );
}
