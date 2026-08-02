import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, ChevronRight, Award } from "lucide-react";
import { experiences } from "../data/cvData";


import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";

export default function Experience() {
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as any } }
  };

  return (
    <PageContainer>
      
      <PageHeader
        icon={Briefcase}
        tag="Experience"
        title="Professional Work History"
        description="Detailed timeline of my full-time development positions and software engineering internships."
      />

      
      <section className="max-w-4xl mx-auto relative pl-8 border-l border-border-line space-y-12">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="relative group"
          >
            
            <div className="absolute -left-[41px] top-2.5 w-6 h-6 rounded-full border-4 border-bg-page bg-primary shadow-sm group-hover:scale-125 transition-transform duration-250 flex items-center justify-center">
              <Briefcase className="w-2.5 h-2.5 text-white" />
            </div>

            
            <Card hoverable={false} className="sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border-line pb-4 mb-6">
                <div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-text-main">
                    {exp.role}
                  </h2>
                  <p className="text-sm font-semibold text-primary mt-0.5">
                    {exp.company}
                  </p>
                </div>
                <div className="flex items-center space-x-1.5 text-xs sm:text-sm font-mono-code text-text-muted shrink-0">
                  <Calendar className="w-4 h-4" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-text-muted">
                  Responsibilities & Actions
                </h3>
                <ul className="space-y-3">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <li key={rIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-text-sub leading-relaxed font-light">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              
              {exp.achievements && exp.achievements.length > 0 && (
                <div className="mt-6 pt-6 border-t border-border-line space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-accent-emerald flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" /> Key Accomplishments
                  </h3>
                  <ul className="space-y-2">
                    {exp.achievements.map((ach, aIdx) => (
                      <li key={aIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-text-sub leading-relaxed font-light">
                        <CheckCircle2 className="w-4 h-4 text-accent-emerald shrink-0 mt-0.5" />
                        <span className="font-medium text-text-main">{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </Card>
          </motion.div>
        ))}
      </section>
    </PageContainer>
  );
}
