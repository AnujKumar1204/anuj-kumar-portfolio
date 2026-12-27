import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
  title: "CivicFlow AI: Agentic AI for Autonomous Complaint Management",

  description: "An AI-powered campus complaint management system that automatically categorizes complaints, detects duplicate reports, determines priority and assigns maintenance tasks to suitable workers based on their availability and proximity. It also enables students, staff and administrators to track complaints from submission to resolution.",

  impact: "Reducing manual intervention and enabling faster complaint resolution.",

  tags: ["Python", "Agentic AI", "LangGraph", "PyTorch", "DistilBERT", "Sentence Transformers", "OR-Tools"],

  color: "from-blue-600 to-indigo-400",

  link: "https://github.com/AnujKumar1204/CivicFlow-AI",
},
  {
  title: "Veritas AI: RAG-Based Fact Verification System",

  description: "An AI-powered fact verification system that evaluates the accuracy of user-provided statements by retrieving and analyzing external evidence from Wikipedia. It generates evidence-backed verdicts, confidence scores and explanations to help users identify misinformation and potential hallucinations in AI-generated content.",

  // workflow: "Extracts factual claims using NLP, retrieves relevant information from Wikipedia and converts it into vector embeddings. FAISS and Maximal Marginal Relevance (MMR) retrieve and rank relevant evidence, while RoBERTa-MNLI evaluates factual consistency. Gemini generates the final verdict and supporting explanation.",

  impact: "Reducing hallucinations in AI-generated content.",

  tags: ["Python", "RAG", "LangChain", "FAISS", "Transformers", "Wikipedia API", "Gemini API"],

  color: "from-violet-600 to-purple-500",

  link: "https://github.com/AnujKumar1204/veritas-ai",
},
  {
  title: "Sauron: AI-Powered Traffic Management System",

  description: "An intelligent traffic management system that dynamically determines green signal durations at four-way intersections based on traffic conditions in each direction. It aims to minimize unnecessary waiting times, reduce congestion and improve traffic flow by adapting signal timings to changing traffic demand.",

  // workflow: "A trained Random Forest model analyzes traffic density across different lanes and predicts green signal durations based on traffic demand. An interactive Streamlit dashboard allows users to simulate different traffic conditions and visualize predicted signal timings.",

  impact: "Reducing unnecessary waiting time, managing traffic congestion and improving intersection efficiency.",

  tags: ["Python", "Random Forest", "Scikit-learn", "Streamlit", "Machine Learning"],

  color: "from-cyan-700 to-teal-500",

  link: "https://github.com/AnujKumar1204/Sauron",
},
  {
  title: "Book Recommendation System",

  description: "A machine learning-based recommendation system that helps readers discover books similar to their favourite titles. It analyzes similarities between books and generates personalized recommendations, making it easier for readers to explore relevant books without manually searching through an extensive catalogue.",

  // workflow: "Book data is preprocessed and transformed into numerical feature representations. A K-Nearest Neighbors (KNN) algorithm computes similarity between books and retrieves the closest matches to the selected title. Recommendations are displayed through an interactive Streamlit interface.",

  impact: "Personalized book discovery and reduced search effort for readers.",

  tags: ["Python", "K-Nearest Neighbors (KNN)", "Streamlit", "Machine Learning"],

  color: "from-emerald-700 to-green-500",

  link: "https://github.com/AnujKumar1204/book-recommendation-system",
},
];

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered) return;
    const timer = window.setTimeout(() => {
      setCurrentIndex((index) => (index + 1) % projects.length);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [currentIndex, hovered]);

  const select = (index: number) => {
    setCurrentIndex((index + projects.length) % projects.length);
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className="overflow-hidden bg-secondary/30 py-20">
      <style>{`
        #projects .project-stage { position: relative; }
        #projects .project-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 5;
          width: 56px;
          height: 56px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          border: 2px solid rgb(59 130 246 / 45%);
          color: #528ff6;
          background: rgb(12 14 20 / 94%);
          box-shadow: 0 6px 20px #0003;
          cursor: pointer;
        }
        #projects .project-prev { left: clamp(12px, 6vw, 96px); }
        #projects .project-next { right: clamp(12px, 6vw, 96px); }
        #projects .project-arrow:hover { border-color: #528ff6; background: #152445; }
        #projects .project-arrow:focus-visible { outline: 2px solid #78aaff; outline-offset: 4px; }
        @media (max-width: 760px) {
          #projects .project-stage { padding-bottom: 80px; }
          #projects .project-arrow { top: auto; bottom: 0; transform: none; width: 48px; height: 48px; }
          #projects .project-prev { left: calc(50% - 60px); }
          #projects .project-next { right: calc(50% - 60px); }
        }
        #projects .project-deck {
          --step: min(43vw, 550px);
          display: grid;
          width: min(420px, calc(100% - 32px));
          margin: 0 auto;
          isolation: isolate;
        }
        #projects .project-slide {
          grid-area: 1 / 1;
          min-width: 0;
          display: flex;
          overflow-wrap: anywhere;
        }
        #projects .project-face {
          width: 100%;
          min-width: 0;
          min-height: 450px;
          padding: clamp(20px, 4vw, 34px);
          display: flex;
          flex-direction: column;
          gap: 16px;
          color: white;
          border-radius: 26px;
          box-shadow: inset 0 0 0 1px #ffffff29, 0 18px 36px #0003;
          background-image: linear-gradient(#07122b33, #07122b80), linear-gradient(135deg, var(--tw-gradient-from), var(--tw-gradient-to));
        }
        #projects .project-face p { font-size: 1rem; line-height: 1.6; }
        #projects .project-face h3 { font-size: clamp(1.4rem, 3vw, 1.875rem); line-height: 1.16; }
        @media (max-width: 850px) {
          #projects .project-deck { --step: 110vw; }
          #projects .project-slide[aria-hidden="true"] { visibility: hidden; }
        }
      `}</style>
      <div className="text-center mb-10 px-4">
        <h2 id="projects-heading" className="text-4xl font-display font-bold mb-3">Projects</h2>
        <p className="text-muted-foreground text-lg">How my projects work</p>
      </div>
      <div className="project-stage">
        <button type="button" className="project-arrow project-prev" aria-label="Previous project"
          onClick={() => select(currentIndex - 1)}>
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <div className="project-deck"
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          onPointerCancel={() => setHovered(false)}>
          {projects.map((project, index) => {
            const delta = (index - currentIndex + projects.length) % projects.length;
            const pos = delta === projects.length - 1 ? -1 : delta;
            const active = pos === 0;
            const adjacent = Math.abs(pos) === 1;
            return (
              <motion.article key={project.link} className="project-slide" aria-hidden={!active}
                initial={false}
                style={{ zIndex: active ? 3 : adjacent ? 2 : 1, pointerEvents: active || adjacent ? "auto" : "none",
                  cursor: adjacent ? "pointer" : "auto", position: "relative", transition: reduced ? "none" : "left 350ms ease", left: pos < 0 ? "calc(-1 * var(--step))" : active ? "0px" : "var(--step)" }}
                animate={{ opacity: active ? 1 : adjacent ? 0.65 : 0, scale: active ? 1 : 0.87, rotate: adjacent ? pos * 5 : 0 }}
                transition={{ duration: reduced ? 0 : 0.35 }}
                onClick={() => { if (adjacent) select(index); }}>
                <div className={`project-face bg-gradient-to-br ${project.color}`}>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => <Badge key={tag} className="text-xs bg-black/20 text-white border-0 hover:bg-black/20">{tag}</Badge>)}
                  </div>
                  <h3 className="font-display font-bold text-white">{project.title}</h3>
                  <p>{project.description}</p>
                  <p>{project.workflow}</p>
                  <div className="border-t border-white/30 pt-4 text-sm font-semibold">{project.impact}</div>
                  <div className="mt-auto pt-1">
                    <Button asChild className="bg-white text-slate-900 hover:bg-white/90 gap-2">
                      <a href={project.link} target="_blank" rel="noopener noreferrer" tabIndex={active ? 0 : -1}
                        style={{ visibility: active ? "visible" : "hidden" }}>
                        <ExternalLink size={16} /> View Project
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
        <button type="button" className="project-arrow project-next" aria-label="Next project"
          onClick={() => select(currentIndex + 1)}>
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
      <div className="relative flex justify-center items-center gap-2 mt-4 md:mt-12">
        {projects.map((project, i) => (
          <button key={project.link} type="button" className="py-4 px-1" onClick={() => select(i)}
            aria-label={project.title} aria-current={i === currentIndex ? "true" : undefined}>
            <span className={`block h-2 rounded-full ${i === currentIndex ? "bg-primary w-6" : "bg-primary/40 w-2"}`} />
          </button>
        ))}
        <span className="sr-only" aria-live={hovered ? "polite" : "off"}>{projects[currentIndex].title}</span>
      </div>
    </section>
  );
};

export default Projects;
