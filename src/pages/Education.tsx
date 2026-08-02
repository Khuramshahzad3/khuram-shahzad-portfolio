import { motion } from "framer-motion";
import { GraduationCap, Award, CheckCircle2, BookOpen, School } from "lucide-react";
import { educations } from "../data/cvData";


import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Badge from "../components/Badge";

export default function Education() {
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as any } }
  };

  return (
    <PageContainer>
      
      <PageHeader
        icon={GraduationCap}
        tag="Education"
        title="Academic Qualifications"
        description="My educational foundations, academic rankings, achievements, and core coursework details."
      />

      
      <section className="max-w-4xl mx-auto relative pl-8 border-l border-border-line space-y-12">
        {educations.map((edu, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="relative group"
          >
            
            <div className="absolute -left-[41px] top-2.5 w-6 h-6 rounded-full border-4 border-bg-page bg-primary shadow-sm group-hover:scale-125 transition-transform duration-250 flex items-center justify-center">
              <School className="w-2.5 h-2.5 text-white" />
            </div>

            
            <Card hoverable={false} className="sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border-line pb-4 mb-6">
                <div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-text-main">
                    {edu.degree}
                  </h2>
                  <p className="text-sm font-semibold text-primary mt-0.5">
                    {edu.institution}
                  </p>
                </div>
                <div className="shrink-0 self-start sm:self-center">
                  <Badge label={edu.duration} variant="primary" />
                </div>
              </div>

              
              <div className="mb-6 p-4 rounded-xl bg-bg-card border border-border-line inline-flex items-center gap-2">
                <span className="text-xs font-bold text-text-muted uppercase tracking-widest">
                  Academic Performance:
                </span>
                <span className="text-sm font-bold font-mono text-primary">
                  {edu.cgpaOrMarks}
                </span>
              </div>

              
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" /> Key Highlights & Positions
                </h3>
                <ul className="space-y-2.5">
                  {edu.highlights.map((high, hIdx) => (
                    <li key={hIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-text-sub leading-relaxed font-light">
                      <CheckCircle2 className="w-4 h-4 text-accent-emerald shrink-0 mt-0.5" />
                      <span>{high}</span>
                    </li>
                  ))}
                </ul>
              </div>

              
              {edu.coursework && edu.coursework.length > 0 && (
                <div className="mt-8 pt-6 border-t border-border-line space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> Relevant Coursework
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, cIdx) => (
                      <Badge key={cIdx} label={course} variant="neutral" />
                    ))}
                  </div>
                </div>
              )}

            </Card>
          </motion.div>
        ))}
      </section>
    </PageContainer>
  );
}
