import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Download, Mail, ExternalLink, Award, GraduationCap, ChevronRight, Cpu, Database } from "lucide-react";
import { personalInfo, experiences, projects, researchInterests, achievements, certifications } from "../data/cvData";

import Card from "../components/Card";
import Badge from "../components/Badge";
import Button from "../components/Button";

const titles = [
  "Full Stack MERN Developer",
  "AI & Machine Learning Enthusiast",
  "Research Aspirant",
  "Software Engineer"
];

export default function Home() {
  const navigate = useNavigate();
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: number;
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      timer = window.setTimeout(() => {
        setDisplayText(currentTitle.substring(0, displayText.length - 1));
      }, 50);
    } else {
      timer = window.setTimeout(() => {
        setDisplayText(currentTitle.substring(0, displayText.length + 1));
      }, 100);
    }

    if (!isDeleting && displayText === currentTitle) {
      timer = window.setTimeout(() => setIsDeleting(true), 1500); // Wait before deleting
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as any } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-24 pb-20"
    >
      <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg z-0" />

        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl z-0" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full bg-accent-emerald/5 blur-3xl z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-tag-bg border border-tag-border shadow-sm shadow-primary/5">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold text-primary tracking-wider uppercase">Available for Research & Dev roles</span>
            </motion.div>

            <div className="space-y-3">
              <motion.h1
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-text-main tracking-tight"
              >
                Hi, I'm <span className="bg-gradient-to-r from-primary to-accent-indigo bg-clip-text text-transparent">{personalInfo.name}</span>
              </motion.h1>

              <motion.div variants={itemVariants} className="h-10 sm:h-12 flex items-center">
                <span className="text-xl sm:text-2xl font-mono text-primary font-semibold">
                  {displayText}
                </span>
                <span className="w-1 h-6 ml-1 bg-primary animate-pulse" />
              </motion.div>
            </div>

            <motion.p
              variants={itemVariants}
              className="text-text-sub text-base sm:text-lg leading-relaxed max-w-2xl font-light"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-2 pt-2">
              <span className="text-xs font-semibold uppercase text-text-muted self-center mr-2">Research Focus:</span>
              {researchInterests.slice(0, 3).map((interest, idx) => (
                <Badge key={idx} label={interest} variant="neutral" />
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
              <Button onClick={() => navigate("/contact")} variant="primary">
                Let's Talk <Mail className="w-4 h-4" />
              </Button>

              <Button onClick={() => navigate("/projects")} variant="secondary">
                View Work <ChevronRight className="w-4 h-4" />
              </Button>

              <Button
                onClick={() => navigate("/resume-cv")}
                variant="secondary"
                className="px-6 py-3 font-semibold text-text-sub hover:text-primary cursor-pointer"
              >
                <Download className="w-4 h-4" /> View Resume / CV
              </Button>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center items-center">

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-72 h-72 md:w-80 md:h-80 rounded-full glass-card p-4 shadow-xl flex items-center justify-center overflow-visible"
            >
              <div className="w-full h-full rounded-full border border-primary/20 flex items-center justify-center relative overflow-hidden group">

                <img
                  src="/KhuramImage.jpg"
                  alt="Khuram Shahzad"
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="absolute -top-4 -left-4 w-14 h-14 rounded-full glass-card flex flex-col items-center justify-center text-primary shadow animate-[bounce_5s_infinite]">
                <span className="text-[10px] font-extrabold tracking-wider">MERN</span>
                <span className="text-[8px] text-text-sub font-mono font-bold">Stack</span>
              </div>

              <div className="absolute -bottom-2 -left-6 w-14 h-14 rounded-full glass-card flex flex-col items-center justify-center text-orange-500 shadow animate-[bounce_6s_infinite_1s]">
                <svg viewBox="0 0 24 24" className="w-5 h-5 mb-0.5" fill="currentColor">
                  <path d="M3.89 15.57L5.6 4.81c.07-.46.52-.76.97-.66.27.06.49.24.58.49l1.83 5.15 4.83-9.13c.23-.44.78-.61 1.22-.38.17.09.3.24.37.42l8.83 16.7-16.32-1.9zm16.32 1.9l-5.69-5.69c-.31-.31-.81-.31-1.12 0l-9.51 9.51 16.32-3.82z" />
                </svg>
                <span className="text-[7.5px] font-bold uppercase tracking-wider">Firebase</span>
              </div>

              <div className="absolute top-12 -right-8 w-14 h-14 rounded-full glass-card flex flex-col items-center justify-center text-accent-indigo shadow animate-[bounce_4s_infinite_0.5s]">
                <span className="text-[10px] font-extrabold tracking-wider">Python</span>
                <span className="text-[8px] text-text-sub font-mono font-bold">Core</span>
              </div>

              <div className="absolute bottom-6 -right-6 w-14 h-14 rounded-full glass-card flex flex-col items-center justify-center text-accent-emerald shadow animate-[bounce_5.5s_infinite_1.5s]">
                <Database className="w-5 h-5 mb-0.5" />
                <span className="text-[9px] font-bold uppercase tracking-wider">SQL</span>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card
          variants={itemVariants}
          hoverable={false}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          <div>
            <span className="block text-3xl sm:text-4xl font-display font-bold text-primary">1.5+</span>
            <span className="text-xs sm:text-sm text-text-muted font-medium">Years Industry Experience</span>
          </div>
          <div className="border-l border-border-line">
            <span className="block text-3xl sm:text-4xl font-display font-bold text-primary">3.62</span>
            <span className="text-xs sm:text-sm text-text-muted font-medium">BS CS CGPA</span>
          </div>
          <div className="border-l border-border-line">
            <span className="block text-3xl sm:text-4xl font-display font-bold text-primary">12+</span>
            <span className="text-xs sm:text-sm text-text-muted font-medium">Professional Certificates</span>
          </div>
          <div className="border-l border-border-line">
            <span className="block text-3xl sm:text-4xl font-display font-bold text-primary">3+</span>
            <span className="text-xs sm:text-sm text-text-muted font-medium">AI & Web Deployments</span>
          </div>
        </Card>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Professional Story</h2>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-main tracking-tight">
              Academic Rigor Combined with Practical Experience.
            </h3>
          </div>
          <div className="lg:col-span-7 space-y-6 text-text-sub font-light text-base sm:text-lg">
            <p>
              I completed my BS in Computer Science in 2026, maintaining a strong academic record (<span className="font-semibold text-text-main">CGPA 3.62</span>). My final year research aspirations and industry experiences have driven me to develop software that integrates machine learning models to solve complex, real-world issues.
            </p>
            <p>
              With practical experience scaling platforms at AICS Technologies and during internships, I specialize in architecting responsive React applications, building robust REST APIs using Node.js, and deploying predictive machine learning services in python.
            </p>
            <button
              onClick={() => navigate("/about")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover transition-colors cursor-pointer"
            >
              Read full story <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Portfolio Highlights</h2>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-main tracking-tight">Featured Projects</h3>
          </div>
          <button
            onClick={() => navigate("/projects")}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-primary bg-tag-bg border border-tag-border hover:bg-primary/10 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            Explore all projects <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.slice(0, 2).map((project) => (
            <Card
              key={project.id}
              onClick={() => navigate("/projects")}
              className="group flex flex-col h-full !p-0 overflow-hidden"
            >
              <div className="h-48 w-full bg-gradient-to-br from-primary/10 to-accent-indigo/5 flex items-center justify-center p-6 border-b border-border-line relative">
                <div className="absolute top-4 left-4">
                  <Badge label="Featured Project" variant="primary" />
                </div>
                <div className="text-center">
                  <span className="block font-display font-bold text-2xl text-text-main group-hover:scale-105 transition-transform duration-300">{project.title}</span>
                  <span className="text-xs text-text-muted mt-1 font-mono-code">{project.subtitle}</span>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h4 className="font-display font-semibold text-lg text-text-main group-hover:text-primary transition-colors flex items-center justify-between">
                    {project.title}
                    <ExternalLink className="w-4 h-4 text-text-muted" />
                  </h4>
                  <p className="text-sm text-text-sub leading-relaxed font-light line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <Badge key={idx} label={tech} variant="neutral" />
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-mono-code bg-bg-card text-text-muted border border-border-line">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2 text-center max-w-2xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary">My Career path</h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-main tracking-tight">Professional Experience</h3>
        </div>

        <div className="relative border-l border-border-line pl-6 sm:pl-8 max-w-3xl mx-auto space-y-8">
          {experiences.slice(0, 2).map((exp, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-4 border-bg-page bg-primary scale-100 group-hover:scale-125 transition-transform duration-200" />

              <Card hoverable={false} className="hover:shadow-md transition-shadow">
                <span className="inline-block text-xs font-mono-code text-primary font-semibold mb-1">
                  {exp.duration}
                </span>
                <h4 className="font-display font-bold text-lg text-text-main">
                  {exp.role}
                </h4>
                <p className="text-sm font-semibold text-text-sub mb-3">
                  {exp.company}
                </p>
                <ul className="text-xs sm:text-sm text-text-sub space-y-1.5 list-disc pl-4 font-light">
                  {exp.responsibilities.slice(0, 2).map((resp, rIdx) => (
                    <li key={rIdx}>{resp}</li>
                  ))}
                </ul>
              </Card>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <Button onClick={() => navigate("/experience")} variant="secondary">
            View Full Timeline <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Academic Focus</h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-main tracking-tight">Research & AI/ML Interests</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
          {researchInterests.map((interest, idx) => (
            <Card
              key={idx}
              className="p-4 text-center hover:border-primary/45 hover:scale-102 hover:shadow-sm"
            >
              <Cpu className="w-5 h-5 text-primary mx-auto mb-2" />
              <span className="text-xs sm:text-sm font-semibold text-text-main">{interest}</span>
            </Card>
          ))}
        </div>

        <div className="text-center pt-2">
          <button
            onClick={() => navigate("/research")}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-primary bg-tag-bg border border-tag-border hover:bg-primary/10 transition-all flex items-center gap-1.5 mx-auto cursor-pointer"
          >
            Review Research Roadmap <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">

        <Card hoverable={false} className="space-y-6">
          <h3 className="font-display font-bold text-xl text-text-main flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" /> Key Achievements
          </h3>
          <div className="space-y-4">
            {achievements.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-lg bg-tag-bg flex items-center justify-center shrink-0 text-primary border border-tag-border">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-main">{item.title}</h4>
                  <p className="text-xs text-text-sub leading-relaxed font-light">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => navigate("/achievements")}
            className="text-xs font-semibold text-primary hover:text-primary-hover flex items-center gap-1 cursor-pointer"
          >
            View all accomplishments <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </Card>

        <Card hoverable={false} className="space-y-6 flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-xl text-text-main flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" /> Recent Credentials
            </h3>
            <div className="space-y-3 mt-4">
              {certifications.slice(0, 4).map((cert, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-text-sub text-xs sm:text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" />
                  <span className="font-medium line-clamp-1">{cert.title}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-4 border-t border-border-line">
            <button
              onClick={() => navigate("/certifications")}
              className="px-4 py-2 rounded-full text-xs font-semibold text-primary bg-tag-bg border border-tag-border hover:bg-primary/10 transition-colors flex items-center gap-1 cursor-pointer"
            >
              See all 12 credentials <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </Card>

      </section>

      {/* 7. LATEST BLOG */}
      {/* <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Technical Articles</h2>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-text-main tracking-tight">Recent Writing</h3>
          </div>
          <Button onClick={() => navigate("/blog")} variant="secondary">
            Visit the Blog <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Card
              key={post.id}
              onClick={() => navigate("/blog")}
              className="group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[11px] text-text-muted font-mono-code">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h4 className="font-display font-bold text-base text-text-main group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h4>
                <p className="text-xs text-text-sub font-light leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex gap-1.5 pt-4 flex-wrap">
                {post.tags.slice(0, 2).map((tag, tIdx) => (
                  <Badge key={tIdx} label={`#${tag}`} variant="neutral" />
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section> */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-primary to-accent-indigo p-8 sm:p-12 text-center text-white overflow-hidden shadow-xl">
          {/* Decorative shapes */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />
          <div className="absolute -bottom-24 -left-24 w-60 h-60 rounded-full bg-white/5 blur-2xl" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">Let's build something intelligent.</h2>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed font-light">
              Are you looking for an experienced Full Stack developer, a graduate research assistant, or a technical contributor? I am open to discussing new opportunities.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <button
                onClick={() => navigate("/contact")}
                className="px-6 py-3 rounded-full text-sm font-semibold bg-white text-primary hover:bg-blue-50 active:scale-95 transition-all shadow shadow-blue-800/10 cursor-pointer"
              >
                Get In Touch
              </button>
              <a
                href={`mailto:${personalInfo.email}`}
                className="px-6 py-3 rounded-full text-sm font-semibold border border-white/30 text-white hover:bg-white/10 active:scale-95 transition-all flex items-center gap-2"
              >
                Send Email
              </a>
            </div>
          </div>
        </div>
      </section>

    </motion.div>
  );
}
