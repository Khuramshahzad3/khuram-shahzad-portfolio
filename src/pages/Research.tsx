import { motion } from "framer-motion";
import { BookOpen, Cpu, Sparkles, FileText, Compass, ListOrdered } from "lucide-react";
import { researchInterests } from "../data/cvData";


import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Badge from "../components/Badge";

export default function Research() {
  const futureTopics = [
    { title: "Explainable AI (XAI) in Clinical Decision Systems", desc: "Developing post-hoc interpretation models (SHAP/Grad-CAM) to make deep convolutional networks transparent for radiologist verification." },
    { title: "Edge-ML Architectures", desc: "Investigating network pruning, quantization, and knowledge distillation techniques to run deep networks locally on low-power IoT microcontrollers." },
    { title: "Privacy-Preserving Federated Learning", desc: "Securing decentralized machine learning models on medical records without shifting raw patient data out of local host systems." }
  ];

  const readingList = [
    { title: "Attention Is All You Need", authors: "Vaswani et al.", year: "2017", tag: "Foundational Transformer Paper" },
    { title: "A Guide for Making Black Box Models Explainable", authors: "Christoph Molnar", year: "2020", tag: "Explainable AI Textbook" },
    { title: "Deep Learning (Adaptive Computation)", authors: "Ian Goodfellow et al.", year: "2016", tag: "Core AI Reference" }
  ];

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as any } }
  };

  return (
    <PageContainer>
      
      <PageHeader
        icon={BookOpen}
        tag="Research Interests"
        title="Research & Academic Focus"
        description="Aligning core software engineering principles with advanced machine learning theories to explore intelligent, transparent, and scalable systems."
      />

      
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        <motion.div variants={itemVariants} className="lg:col-span-6 space-y-4">
          <h2 className="text-xl font-display font-bold text-text-main flex items-center gap-2">
            <Compass className="w-5 h-5 text-primary" /> Research Philosophy
          </h2>
          <Card hoverable={false} className="text-text-sub font-light leading-relaxed space-y-4">
            <p>
              I am passionate about developing intelligent systems that leverage Artificial Intelligence, Machine Learning, and Data Science to solve real-world problems. As AI continues to transform industries such as healthcare, finance, education, and smart technologies, I aspire to build reliable, scalable, and data-driven solutions that create meaningful impact.
            </p>

            <p>
              My research interests include Artificial Intelligence, Machine Learning, Data Science, Deep Learning, Computer Vision, Natural Language Processing, and Predictive Analytics. I aim to develop intelligent models that can learn from complex data, deliver accurate predictions, and support informed decision-making while remaining efficient, robust, and practical for real-world applications.
            </p>
          </Card>
        </motion.div>

        
        <motion.div variants={itemVariants} className="lg:col-span-6 space-y-4">
          <h2 className="text-xl font-display font-bold text-text-main flex items-center gap-2">
            <ListOrdered className="w-5 h-5 text-primary" /> Research Roadmap
          </h2>
          <Card hoverable={false} className="space-y-4">
            {[
              { step: "01", title: "Foundational Work", desc: "Concluded BS Computer Science at University of Gujrat with 3.62 CGPA, emphasizing algorithm design and AI principles." },
              { step: "02", title: "Specialization Studies", desc: "Completed 12 technical certifications focusing on Advanced AI, Deep Learning, and Python-based automation." },
              { step: "03", title: "Graduate Preparation", desc: "Drafting research proposals on Explainable AI architectures for clinical decision support systems." },
              { step: "04", title: "MS in AI/ML/DS", desc: "Applying for MS admissions in Artificial Intelligence, Machine Learning, and Data Science at leading international universities to advance expertise in intelligent systems and data-driven technologies." }
            ].map((road, idx) => (
              <div key={idx} className="flex gap-4 items-start"> 
                <span className="text-xs font-mono-code font-extrabold text-primary bg-brand-primary-light px-2 py-0.5 rounded shrink-0">
                  {road.step}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-text-main">{road.title}</h4>
                  <p className="text-xs text-text-sub leading-relaxed font-light">{road.desc}</p>
                </div>
              </div>
            ))}
          </Card>
        </motion.div>
      </section>

      
      <section className="space-y-6">
        <h2 className="text-xl font-display font-bold text-text-main flex items-center gap-2">
          <Cpu className="w-5 h-5 text-primary" /> Key Investigation Domains
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {researchInterests.map((interest, idx) => (
            <Card
              key={idx}
              variants={itemVariants}
              className="p-4 text-center hover:border-primary/45 hover:scale-102"
            >
              <span className="text-xs font-semibold text-text-main">{interest}</span>
            </Card>
          ))}
        </div>
      </section>

      
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        
        <Card hoverable={false} glass={false} className="space-y-6">
          <h3 className="font-display font-bold text-lg text-text-main flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" /> Proposed Graduate Projects
          </h3>
          <div className="space-y-4">
            {futureTopics.map((topic, idx) => (
              <div key={idx} className="space-y-1">
                <h4 className="text-sm font-bold text-text-main">{topic.title}</h4>
                <p className="text-xs text-text-sub leading-relaxed font-light">{topic.desc}</p>
              </div>
            ))}
          </div>
        </Card>

        
        <Card hoverable={false} glass={false} className="space-y-6 flex flex-col justify-between">
          <div className="space-y-6">
            <h3 className="font-display font-bold text-lg text-text-main flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" /> Active Literature Reading List
            </h3>
            <div className="space-y-4">
              {readingList.map((book, idx) => (
                <div key={idx} className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-text-main">{book.title}</h4>
                    <p className="text-xs text-text-sub font-light">{book.authors} ({book.year})</p>
                  </div>
                  <Badge label={book.tag} variant="neutral" />
                </div>
              ))}
            </div>
          </div>
        </Card>

      </section>

      
      <Card hoverable={false} className="text-center space-y-4">
        <h2 className="text-xl font-display font-bold text-text-main flex items-center justify-center gap-2">
          <FileText className="w-5 h-5 text-primary" /> Research Publications
        </h2>
        <div className="max-w-md mx-auto space-y-2 py-4">
          <span className="text-sm font-mono-code font-bold text-primary uppercase tracking-widest block">
            Publications Coming Soon
          </span>
          <p className="text-xs sm:text-sm text-text-sub font-light leading-relaxed">
            I am currently drafting research papers on explainable deep learning methodologies applied to healthcare classification models. Preprints and publication references will be cataloged here once reviewed.
          </p>
        </div>
      </Card>
    </PageContainer>
  );
}
