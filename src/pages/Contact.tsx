import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare } from "lucide-react";
import { Github, Linkedin } from "../components/SocialIcons";
import { personalInfo } from "../data/cvData";


import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Button from "../components/Button";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg("Please fill in all required fields (Name, Email, and Message).");
      return;
    }
    setErrorMsg("");
    setIsSubmitting(true);

    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as any } }
  };

  return (
    <PageContainer>
      
      <PageHeader
        icon={MessageSquare}
        tag="Connect"
        title="Get In Touch"
        description="Have an interesting project, research topic, or job opening? I'd love to hear from you."
      />

      
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
        
        
        <motion.div variants={itemVariants} className="lg:col-span-5 space-y-6">
          <Card hoverable={false} className="space-y-6">
            <h3 className="font-display font-bold text-lg text-text-main">
              Contact Information
            </h3>
            
            <div className="space-y-4">
              
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-tag-bg flex items-center justify-center text-primary shrink-0 border border-tag-border">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Email Address</span>
                  <a href={`mailto:${personalInfo.email}`} className="text-sm font-medium text-text-sub hover:text-primary break-all">
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-tag-bg flex items-center justify-center text-primary shrink-0 border border-tag-border">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Phone Number</span>
                  <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="text-sm font-medium text-text-sub hover:text-primary">
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-tag-bg flex items-center justify-center text-primary shrink-0 border border-tag-border">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Current Location</span>
                  <span className="text-sm font-medium text-text-main">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          
          <Card hoverable={false} className="space-y-4">
            <h4 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider">
              Social Channels
            </h4>
            <div className="flex gap-3">
              <Button
                href={personalInfo.linkedin}
                variant="secondary"
                className="flex-1 rounded-xl !py-2.5 text-xs font-semibold"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </Button>
              <Button
                href={personalInfo.github}
                variant="secondary"
                className="flex-1 rounded-xl !py-2.5 text-xs font-semibold"
              >
                <Github className="w-4 h-4" /> GitHub
              </Button>
            </div>
          </Card>
        </motion.div>

        
        <motion.div variants={itemVariants} className="lg:col-span-7">
          <Card hoverable={false}>
            {isSuccess ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-accent-emerald mx-auto border border-emerald-100">
                  <CheckCircle2 className="w-10 h-10 animate-bounce" />
                </div>
                <h3 className="font-display font-bold text-xl text-text-main">Message Sent Successfully!</h3>
                <p className="text-xs sm:text-sm text-text-sub font-light leading-relaxed max-w-sm mx-auto">
                  Thank you for reaching out. I have received your message and will respond to your inquiry shortly.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-primary bg-tag-bg border border-tag-border hover:bg-primary/10 transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display font-bold text-lg text-text-main">
                  Send a Direct Message
                </h3>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-650">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-text-muted uppercase tracking-wide">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm bg-bg-page border border-border-line rounded-xl focus:outline-none focus:border-primary text-text-main"
                    />
                  </div>

                  
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-text-muted uppercase tracking-wide">
                      Your Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm bg-bg-page border border-border-line rounded-xl focus:outline-none focus:border-primary text-text-main"
                    />
                  </div>
                </div>

                
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-text-muted uppercase tracking-wide">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Research Collaboration"
                    className="w-full px-4 py-2.5 text-xs sm:text-sm bg-bg-page border border-border-line rounded-xl focus:outline-none focus:border-primary text-text-main"
                  />
                </div>

                
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-text-muted uppercase tracking-wide">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, timeline, or research proposal..."
                    className="w-full px-4 py-2.5 text-xs sm:text-sm bg-bg-page border border-border-line rounded-xl focus:outline-none focus:border-primary text-text-main resize-none"
                  />
                </div>

                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold text-white bg-primary hover:bg-primary-hover disabled:bg-primary/60 disabled:scale-100 hover:scale-[1.01] active:scale-95 shadow-md shadow-primary/10 hover:shadow-primary/20 transition-all duration-200 gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>Sending Message...</>
                  ) : (
                    <>
                      Send Message <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </Card>
        </motion.div>

      </section>
    </PageContainer>
  );
}
