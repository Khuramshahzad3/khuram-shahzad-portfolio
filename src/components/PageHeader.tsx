import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface PageHeaderProps {
  icon?: LucideIcon;
  tag?: string;
  title: string;
  description: string;
  itemVariants?: any;
}

export const defaultItemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as any } }
};

export default function PageHeader({ 
  icon: Icon, 
  tag, 
  title, 
  description, 
  itemVariants = defaultItemVariants 
}: PageHeaderProps) {
  return (
    <section className="space-y-4 text-center max-w-3xl mx-auto mb-12">
      {tag && (
        <motion.div 
          variants={itemVariants} 
          className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-tag-bg border border-tag-border shadow-sm shadow-primary/5"
        >
          {Icon && <Icon className="w-3.5 h-3.5 text-primary" />}
          <span className="text-xs font-bold text-primary uppercase tracking-widest">{tag}</span>
        </motion.div>
      )}
      <motion.h1 
        variants={itemVariants} 
        className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-main tracking-tight"
      >
        {title}
      </motion.h1>
      <motion.p 
        variants={itemVariants} 
        className="text-text-sub text-base sm:text-lg font-light leading-relaxed"
      >
        {description}
      </motion.p>
    </section>
  );
}
