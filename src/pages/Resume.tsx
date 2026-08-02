import { useState } from "react";
import { FileText, Download, ExternalLink } from "lucide-react";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";

type DocType = "resume" | "cv";

export default function Resume() {
  const [activeDoc, setActiveDoc] = useState<DocType>("resume");

  const docConfig = {
    resume: {
      title: "Khuram Shahzad - Resume",
      path: "/Resume CV/Khuram_Shahzad_Resume.pdf",
      fileName: "Khuram_Shahzad_Resume.pdf"
    },
    cv: {
      title: "Khuram Shahzad - CV",
      path: "/Resume CV/Khuram_Shahzad_CV.pdf",
      fileName: "Khuram_Shahzad_CV.pdf"
    }
  };

  const active = docConfig[activeDoc];

  return (
    <PageContainer>
      <PageHeader
        icon={FileText}
        tag="Documents"
        title="Resume & CV"
        description="View or download my detailed professional resume and comprehensive curriculum vitae."
      />

      <section className="flex flex-col sm:flex-row gap-4 items-center justify-between max-w-4xl mx-auto p-4 rounded-2xl glass-card mb-8">
        <div className="flex gap-2 bg-bg-page p-1 rounded-xl border border-border-line w-full sm:w-auto">
          <button
            onClick={() => setActiveDoc("resume")}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
              activeDoc === "resume"
                ? "bg-primary text-white shadow-md shadow-primary/20"
                : "text-text-sub hover:bg-bg-card hover:text-text-main"
            }`}
          >
            Professional Resume
          </button>
          <button
            onClick={() => setActiveDoc("cv")}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
              activeDoc === "cv"
                ? "bg-primary text-white shadow-md shadow-primary/20"
                : "text-text-sub hover:bg-bg-card hover:text-text-main"
            }`}
          >
            Curriculum Vitae (CV)
          </button>
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          <a
            href={active.path}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-border-line text-text-sub hover:text-primary hover:bg-bg-page transition-all cursor-pointer"
          >
            <span>View Fullscreen</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <a
            href={active.path}
            download={active.fileName}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-primary text-white hover:bg-primary-hover shadow shadow-primary/20 transition-all cursor-pointer"
          >
            <span>Download</span>
            <Download className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <section className="max-w-4xl mx-auto w-full rounded-2xl overflow-hidden border border-border-line bg-bg-card shadow-xl p-2 relative mb-12">
        <div className="w-full h-[80vh] min-h-[600px] rounded-xl overflow-hidden relative">
          <iframe
            src={`${active.path}#toolbar=1&navpanes=1`}
            className="w-full h-full border-none"
            title={active.title}
          />
        </div>
      </section>
    </PageContainer>
  );
}
