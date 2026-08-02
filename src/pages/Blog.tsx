import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Search, Clock, ArrowLeft, Calendar, Share2, Heart } from "lucide-react";
import { blogPosts, type BlogPost } from "../data/cvData";


import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Button from "../components/Button";

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const isLiked = liked[id];
    setLiked({ ...liked, [id]: !isLiked });
    setLikes({ ...likes, [id]: (likes[id] || 0) + (isLiked ? -1 : 1) });
  };

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" as any } }
  };

  
  const renderMarkdown = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("###")) {
        return <h4 key={idx} className="text-base sm:text-lg font-bold text-text-main mt-6 mb-2">{trimmed.replace("###", "")}</h4>;
      }
      if (trimmed.startsWith("##")) {
        return <h3 key={idx} className="text-lg sm:text-xl font-bold text-text-main mt-8 mb-3 border-b border-border-line pb-1">{trimmed.replace("##", "")}</h3>;
      }
      if (trimmed.startsWith("#")) {
        return <h2 key={idx} className="text-xl sm:text-2xl font-display font-extrabold text-text-main mt-4 mb-4">{trimmed.replace("#", "")}</h2>;
      }
      if (trimmed.startsWith("-") || trimmed.startsWith("*")) {
        return <li key={idx} className="text-xs sm:text-sm text-text-sub ml-6 list-disc mb-1.5 font-light leading-relaxed">{trimmed.substring(1).trim()}</li>;
      }
      if (trimmed.startsWith("1.") || trimmed.startsWith("2.") || trimmed.startsWith("3.")) {
        return <li key={idx} className="text-xs sm:text-sm text-text-sub ml-6 list-decimal mb-1.5 font-light leading-relaxed">{trimmed.substring(2).trim()}</li>;
      }
      if (trimmed.startsWith("\`\`\`")) {
        return null;
      }
      if (trimmed === "") {
        return <div key={idx} className="h-2" />;
      }
      return <p key={idx} className="text-xs sm:text-sm text-text-sub mb-4 font-light leading-relaxed">{line}</p>;
    });
  };

  return (
    <PageContainer>
      <AnimatePresence mode="wait">
        {!selectedPost ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-12"
          >
            
            <PageHeader
              icon={FileText}
              tag="Blog"
              title="Technical Articles & Guides"
              description="Insights, notes, and tutorials covering software engineering, React updates, and machine learning pipelines."
            />

            
            <div className="relative w-full max-w-md mx-auto p-2 rounded-2xl glass-card">
              <Search className="absolute left-5 top-4.5 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search articles or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 text-xs sm:text-sm bg-bg-page border border-border-line rounded-xl focus:outline-none focus:border-primary text-text-main transition-colors"
              />
            </div>

            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Card
                  key={post.id}
                  variants={itemVariants}
                  onClick={() => setSelectedPost(post)}
                  className="group flex flex-col justify-between h-full"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] text-text-muted font-mono-code">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {post.readTime}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-lg text-text-main group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-text-sub font-light leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border-line mt-6 flex justify-between items-center">
                    <div className="flex gap-1.5 flex-wrap">
                      {post.tags.slice(0, 2).map((tag, idx) => (
                        <Badge key={idx} label={`#${tag}`} variant="neutral" />
                      ))}
                    </div>
                    <div className="flex items-center gap-3 text-text-muted text-xs font-mono">
                      <button 
                        onClick={(e) => handleLike(post.id, e)} 
                        className={`flex items-center gap-1 hover:text-red-500 transition-colors cursor-pointer ${liked[post.id] ? "text-red-500" : ""}`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${liked[post.id] ? "fill-current animate-none" : ""}`} /> 
                        <span>{likes[post.id] || 0}</span>
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-10">
                <p className="text-text-muted">No articles match your current search.</p>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="reader"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="max-w-3xl mx-auto space-y-8"
          >
            
            <Button
              onClick={() => setSelectedPost(null)}
              variant="secondary"
              className="rounded-xl !px-4 !py-2 hover:scale-[1.01]"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Articles
            </Button>

            
            <div className="space-y-4 pb-6 border-b border-border-line">
              <div className="flex flex-wrap gap-2">
                {selectedPost.tags.map((tag, idx) => (
                  <Badge key={idx} label={`#${tag}`} variant="primary" />
                ))}
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-text-main leading-tight">
                {selectedPost.title}
              </h1>
              <div className="flex items-center gap-4 text-xs font-mono-code text-text-muted">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {selectedPost.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {selectedPost.readTime}
                </span>
                <button 
                  onClick={(e) => handleLike(selectedPost.id, e)} 
                  className={`flex items-center gap-1 hover:text-red-500 transition-colors ml-auto cursor-pointer ${liked[selectedPost.id] ? "text-red-500" : ""}`}
                >
                  <Heart className={`w-3.5 h-3.5 ${liked[selectedPost.id] ? "fill-current" : ""}`} /> 
                  <span>{likes[selectedPost.id] || 0} Likes</span>
                </button>
              </div>
            </div>

            
            <article className="prose max-w-none">
              {renderMarkdown(selectedPost.content)}
            </article>

            
            <div className="pt-8 border-t border-border-line flex justify-between items-center">
              <span className="text-xs text-text-muted font-mono-code">Written by {selectedPost.excerpt ? "Khuram Shahzad" : ""}</span>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Link copied to clipboard!");
                }}
                className="inline-flex items-center gap-1 text-xs text-text-sub hover:text-primary transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" /> Copy Share Link
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </PageContainer>
  );
}
