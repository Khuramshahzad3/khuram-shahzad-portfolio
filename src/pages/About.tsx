import { motion } from "framer-motion";
import { User, Target, BookOpen, Eye, Calendar } from "lucide-react";
import { personalInfo, roadmapData } from "../data/cvData";


import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Badge from "../components/Badge";

export default function About() {
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as any } }
  };

  return (
    <PageContainer>
      
      <PageHeader
        icon={User}
        tag="About Me"
        title="My Story & Academic Objectives"
        description="A full-stack software developer who merges code engineering with scientific AI exploration."
      />

      
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        <motion.div variants={itemVariants} className="lg:col-span-8 space-y-6 text-text-sub text-base sm:text-lg font-light leading-relaxed">
          <h2 className="text-xl font-display font-bold text-text-main flex items-center gap-2">
            Professional Narrative
          </h2>
          <p>
            My computing journey started during my Intermediate Pre-Engineering studies at <span className="font-semibold text-text-main">Government Zamindar Graduate College</span>. I graduated with a remarkable score of <span className="font-semibold text-text-main">96.63%</span>, reinforcing my foundation in algebra, logic, and scientific problem-solving.
          </p>
          <p>
            Entering the <span className="font-semibold text-text-main">University of Gujrat</span> for my Bachelor of Science in Computer Science (2022 - 2026), I immediately focused on algorithms, software design, and database systems. Over eight semesters, I kept myself at the top of the class, securing <span className="font-semibold text-text-main">2nd Position in both the 2nd Semester (SGPA 3.83) and the 8th Semester (SGPA 3.94)</span>, graduating with a final <span className="font-semibold text-text-main">CGPA of 3.62 / 4.00</span>.
          </p>
          <p>
            Parallel to my academics, I spent 1.5 years working in the software industry. As a Full Stack Developer at AICS Technologies and through internships, I built real-world products using the MERN Stack. To satisfy my interest in intelligent systems, I integrated generative AI models (OpenAI APIs) and built custom Scikit-Learn price predictors, bridging the gap between web platforms and intelligence.
          </p>
        </motion.div>

        
        <Card variants={itemVariants} hoverable={false} className="lg:col-span-4 space-y-4">
          <h3 className="font-display font-semibold text-base text-text-main border-b border-border-line pb-2">
            Personal Details
          </h3>
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex justify-between">
              <span className="text-text-muted font-medium">Name:</span>
              <span className="text-text-main font-semibold">{personalInfo.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted font-medium">Degree:</span>
              <span className="text-text-main font-semibold text-right">BS Computer Science</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted font-medium">Institution:</span>
              <span className="text-text-main font-semibold text-right">University of Gujrat</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted font-medium">Location:</span>
              <span className="text-text-main font-semibold">{personalInfo.location}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted font-medium">Research Areas:</span>
              <span className="text-text-main font-semibold text-right">AI/ML/DS</span>
            </div>
          </div>
        </Card>
      </section>

      
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        
        <Card variants={itemVariants} hoverable={true} glass={false} className="space-y-4">
          <div className="w-10 h-10 rounded-xl bg-brand-primary-light flex items-center justify-center text-primary">
            <Target className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-lg text-text-main">My Mission</h3>
          <p className="text-xs sm:text-sm text-text-sub leading-relaxed font-light">
            {personalInfo.mission}
          </p>
        </Card>

        
        <Card variants={itemVariants} hoverable={true} glass={false} className="space-y-4">
          <div className="w-10 h-10 rounded-xl bg-brand-primary-light flex items-center justify-center text-primary">
            <Eye className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-lg text-text-main">My Vision</h3>
          <p className="text-xs sm:text-sm text-text-sub leading-relaxed font-light">
            {personalInfo.vision}
          </p>
        </Card>

        
        <Card variants={itemVariants} hoverable={true} glass={false} className="space-y-4">
          <div className="w-10 h-10 rounded-xl bg-brand-primary-light flex items-center justify-center text-primary">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-lg text-text-main">Research Focus</h3>
          <p className="text-xs sm:text-sm text-text-sub leading-relaxed font-light">
            {personalInfo.researchGoal}
          </p>
        </Card>

      </section>

      
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Roadmap</h2>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-text-main">Career & Research Timeline</h3>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {roadmapData.map((item, idx) => (
            <Card
              key={idx}
              variants={itemVariants}
              className="space-y-3 relative overflow-hidden group flex flex-col justify-between"
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary to-accent-indigo transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <div className="flex items-center justify-between">
                <Badge label={item.year} variant="primary" />
                <Calendar className="w-4 h-4 text-text-muted" />
              </div>
              <h4 className="font-display font-bold text-base text-text-main">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-text-sub leading-relaxed font-light">
                {item.desc}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </PageContainer>
  );
}
