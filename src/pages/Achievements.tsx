import { Award, Laptop, Trophy, Medal, CheckCircle2 } from "lucide-react";
import { achievements } from "../data/cvData";


import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";

export default function Achievements() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "laptop":
        return <Laptop className="w-6 h-6 text-primary" />;
      case "award":
        return <Medal className="w-6 h-6 text-accent-indigo" />;
      case "graduation":
        return <Trophy className="w-6 h-6 text-yellow-600" />;
      default:
        return <Award className="w-6 h-6 text-primary" />;
    }
  }; 

  const itemVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.5, ease: "easeOut" as any } }
  };

  return (
    <PageContainer>
      
      <PageHeader
        icon={Trophy}
        tag="Honors"
        title="Awards & Recognition"
        description="Honors conferred by the government and university academic boards recognizing scholastic achievements."
      />

      
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {achievements.map((item, idx) => (
          <Card
            key={idx}
            variants={itemVariants}
            className="flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-tag-bg flex items-center justify-center shrink-0 border border-tag-border">
                {getIcon(item.icon)}
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg text-text-main leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-text-sub leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </div>
            <div className="pt-6 border-t border-border-line mt-6 flex items-center space-x-1.5 text-xs text-accent-emerald font-medium">
              <CheckCircle2 className="w-4 h-4" />
              <span>Academic Merit Verified</span>
            </div>
          </Card>
        ))}
      </section>

      
      <section className="max-w-4xl mx-auto p-8 rounded-3xl bg-gradient-to-br from-primary/5 to-accent-indigo/10 border border-primary/10 text-center space-y-6 animate-none">
        <h3 className="font-display font-bold text-xl text-text-main">
          Scholastic Summary
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-4 bg-bg-page border border-border-line rounded-2xl shadow-sm">
            <span className="block text-2xl font-bold font-mono text-primary">Top 5%</span>
            <span className="text-xs text-text-muted">Class Rank Standing</span>
          </div>
          <div className="p-4 bg-bg-page border border-border-line rounded-2xl shadow-sm">
            <span className="block text-2xl font-bold font-mono text-primary">3.94 SGPA</span>
            <span className="text-xs text-text-muted">Peak Semester Score</span>
          </div>
          <div className="p-4 bg-bg-page border border-border-line rounded-2xl shadow-sm">
            <span className="block text-2xl font-bold font-mono text-primary">100% Merit</span>
            <span className="text-xs text-text-muted">Government Award Eligible</span>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
