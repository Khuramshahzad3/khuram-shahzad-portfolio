import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Laptop, Cpu, Database, Settings, Award } from "lucide-react";
import { skills } from "../data/cvData";


import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";

type CategoryKey = "all" | "programming" | "frontend" | "backend" | "database" | "tools" | "aiMl" | "softSkills";

interface SkillItem {
  name: string;
  level: number;
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState<CategoryKey>("all");

  const tabItems: { id: CategoryKey; label: string }[] = [
    { id: "all", label: "All Skills" },
    { id: "programming", label: "Languages" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "database", label: "Databases" },
    { id: "aiMl", label: "AI & ML" },
    { id: "tools", label: "Developer Tools" },
    { id: "softSkills", label: "Soft Skills" },
  ];

  const getIcon = (category: string) => {
    switch (category) {
      case "programming":
        return <Terminal className="w-5 h-5" />;
      case "frontend":
        return <Laptop className="w-5 h-5" />;
      case "backend":
        return <Settings className="w-5 h-5" />;
      case "database":
        return <Database className="w-5 h-5" />;
      case "aiMl":
        return <Cpu className="w-5 h-5" />;
      default:
        return <Award className="w-5 h-5" />;
    }
  };

  const getSkillsToDisplay = (): { category: string; list: SkillItem[] }[] => {
    if (activeTab === "all") {
      return [
        { category: "programming", list: skills.programming },
        { category: "frontend", list: skills.frontend },
        { category: "backend", list: skills.backend },
        { category: "database", list: skills.database },
        { category: "aiMl", list: skills.aiMl },
        { category: "tools", list: skills.tools },
        { category: "softSkills", list: skills.softSkills },
      ];
    }

    return [{ category: activeTab, list: skills[activeTab] as SkillItem[] }];
  };

  const formatCategoryName = (name: string): string => {
    switch (name) {
      case "programming": return "Programming Languages";
      case "frontend": return "Frontend Engineering";
      case "backend": return "Backend Engineering & API Design";
      case "database": return "Database Systems";
      case "tools": return "Developer Tools & Platforms";
      case "aiMl": return "Artificial Intelligence & Machine Learning";
      case "softSkills": return "Professional Soft Skills";
      default: return name;
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <PageContainer>
      
      <PageHeader
        icon={Cpu}
        tag="Expertise"
        title="Technical Skillset & Frameworks"
        description="A summary of my engineering expertise and scientific computing skills."
      />

      
      <section className="flex flex-wrap justify-center gap-2 border-b border-border-line pb-4">
        {tabItems.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === tab.id
                ? "bg-primary text-white shadow shadow-primary/20"
                : "bg-bg-card text-text-sub hover:bg-border-line"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </section>

      
      <section className="space-y-12">
        {getSkillsToDisplay().map((group, gIdx) => (
          <motion.div
            key={gIdx}
            variants={itemVariants}
            className="space-y-6"
          >
            <div className="flex items-center space-x-3 border-b border-border-line pb-2">
              <div className="w-8 h-8 rounded-lg bg-tag-bg flex items-center justify-center text-primary border border-tag-border">
                {getIcon(group.category)}
              </div>
              <h3 className="font-display font-bold text-lg text-text-main">
                {formatCategoryName(group.category)}
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {group.list.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="px-4 py-2.5 bg-bg-card border border-border-line rounded-xl text-text-main text-xs sm:text-sm font-semibold flex items-center gap-2 hover:scale-[1.02] hover:border-primary/35 hover:text-primary transition-all shadow-sm cursor-default"
                >
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  {skill.name}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </section>
    </PageContainer>
  );
}
