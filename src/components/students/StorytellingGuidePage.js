import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Lightbulb,
  Maximize2,
  Mic,
  Minimize2,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import "./Debate2026Page.css";

const PDF_URL = `${process.env.PUBLIC_URL || ""}/Excellence_Voices_Storytelling_Competition_Guide_Part_1.pdf`;
const PDF_FILENAME = "Excellence_Voices_Storytelling_Competition_Guide_Part_1.pdf";

const COVER_PILLARS = [
  {
    number: 1,
    title: "Learn Storytelling Skills",
    icon: BookOpen,
  },
  {
    number: 2,
    title: "Build Stage Confidence",
    icon: Lightbulb,
  },
  {
    number: 3,
    title: "Present Creatively",
    icon: Users,
  },
  {
    number: 4,
    title: "Prepare for the Storytelling Competition",
    icon: Award,
  },
];

const GUIDE_TOPICS = [
  { number: 1, title: "What Is Storytelling?", page: 4 },
  { number: 2, title: "Elements of a Good Story", page: 5 },
  { number: 3, title: "The Story Structure – Beginning, Middle and Ending", page: 6 },
  { number: 4, title: "Creating an Interesting Opening", page: 7 },
  { number: 5, title: "Voice Modulation and Pronunciation", page: 8 },
  { number: 6, title: "Facial Expressions", page: 9 },
  { number: 7, title: "Body Language and Gestures", page: 10 },
  { number: 8, title: "Bringing Characters to Life", page: 11 },
  { number: 9, title: "Making Stories Interesting", page: 12 },
  { number: 10, title: "Stage Confidence and Presentation", page: 13 },
  { number: 11, title: "Storytelling Practice Techniques", page: 14 },
  { number: 12, title: "Competition Guidelines and Judging Criteria", page: 15 },
];

export default function StorytellingGuidePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewerPage, setViewerPage] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setViewerPage(null);
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredTopics = GUIDE_TOPICS.filter((topic) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      topic.title.toLowerCase().includes(q) ||
      `topic ${topic.number}`.includes(q) ||
      `page ${topic.page}`.includes(q) ||
      topic.number.toString() === q
    );
  });

  const activePdfUrl = viewerPage ? `${PDF_URL}#page=${viewerPage}` : PDF_URL;

  return (
    <div className="debate-container">
      {/* Breadcrumb */}
      <div className="debate-breadcrumb">
        <Link to="/students/other-materials">
          <ArrowLeft size={16} /> Back to Other Materials
        </Link>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-active">Storytelling Competition Guide (Part 1)</span>
      </div>

      {/* Hero Banner */}
      <div className="debate-hero-card">
        <div
          className="debate-badge"
          style={{
            background: "rgba(16, 185, 129, 0.22)",
            border: "1px solid rgba(167, 243, 208, 0.45)",
            color: "#ecfdf5",
          }}
        >
          <Mic size={15} /> Part 1 • Storytelling Skills &amp; Competition Guidelines
        </div>
        <h1 className="debate-title">Storytelling Competition Guide</h1>
        <p className="debate-subtitle">
          Official preparation guide from <strong>Excellence — Empowering Young Voices</strong>,{" "}
          <strong>Common for Grades 1 – 9</strong>. Learn core storytelling skills, build stage confidence,
          present creatively, and prepare for the Storytelling Competition.
        </p>

        <div className="debate-meta-tags">
          <span className="debate-meta-pill">
            <Users size={14} /> Common for Grades 1 – 9
          </span>
          <span className="debate-meta-pill">
            <BookOpen size={14} /> Part 1 • 12 Indexed Topics
          </span>
          <span className="debate-meta-pill">
            <FileText size={14} /> Index Pages 4–15
          </span>
          <span className="debate-meta-pill">
            <Sparkles size={14} /> Skills &amp; Competition Guidelines
          </span>
        </div>
      </div>

      {/* Featured Guide Action Card */}
      <div className="debate-card featured-card" style={{ marginBottom: "28px" }}>
        <div className="debate-card-header">
          <span
            className="module-number-tag"
            style={{ background: "rgba(5, 150, 105, 0.1)", color: "#047857" }}
          >
            Part 1 • Common for Grades 1 – 9
          </span>
          <span className="pdf-icon-badge" style={{ background: "#ecfdf5", color: "#047857" }}>
            <FileText size={14} /> PDF Guide
          </span>
        </div>

        <h2 className="debate-card-title">
          Excellence Storytelling Competition Guide — Part 1
        </h2>
        <p className="debate-card-desc">
          Covers <strong>Storytelling Skills &amp; Competition Guidelines</strong> across 12 structured topics
          (pages 4–15), from story structure and voice modulation to stage confidence, practice techniques, and
          judging criteria.
        </p>

        <div className="debate-card-actions">
          <button
            type="button"
            className="btn-primary-view"
            onClick={() => setViewerPage(1)}
          >
            <Eye size={16} /> View Guide
          </button>
          <a
            href={PDF_URL}
            download={PDF_FILENAME}
            className="btn-secondary-action"
          >
            <Download size={16} /> Download PDF
          </a>
          <a
            href={PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-action"
          >
            <ExternalLink size={16} /> Open in New Tab
          </a>
        </div>
      </div>

      {/* 4 Key Focus Areas */}
      <div className="debate-card" style={{ marginBottom: "28px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            marginBottom: "16px",
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: "18px",
                color: "var(--primary)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <CheckCircle2 size={18} color="#047857" /> What You Will Build in Part 1
            </h3>
            <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: "14px" }}>
              Core outcomes highlighted in the Storytelling Competition Guide (Common for Grades 1 – 9).
            </p>
          </div>
          <button
            type="button"
            className="btn-secondary-action"
            onClick={() => setViewerPage(15)}
          >
            <Eye size={15} /> View Judging Criteria (Page 15)
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "12px",
          }}
        >
          {COVER_PILLARS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.number}
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  padding: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    background: "rgba(5, 150, 105, 0.1)",
                    color: "#047857",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <IconComponent size={18} />
                </div>
                <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "14px", lineHeight: 1.35 }}>
                  {item.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls Bar: Title + Search */}
      <div className="debate-controls-bar">
        <div>
          <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 800, color: "var(--primary)" }}>
            12 Guide Topics (Index)
          </h2>
          <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#64748b" }}>
            Click any topic to jump directly to its page in the Storytelling Competition Guide.
          </p>
        </div>

        <div className="debate-search-box">
          <Search size={18} className="debate-search-icon" />
          <input
            type="text"
            className="debate-search-input"
            placeholder="Search topic (e.g., Voice, Expressions, Judging)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search storytelling guide topics"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              style={{
                position: "absolute",
                right: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: "#64748b",
                display: "flex",
                padding: 0,
              }}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {filteredTopics.length === 0 ? (
        <div className="debate-card" style={{ textAlign: "center", padding: "36px 20px", color: "#64748b" }}>
          No storytelling topics matched "{searchQuery}".
        </div>
      ) : (
        <div className="debate-grid">
          {filteredTopics.map((topic) => (
            <div key={topic.number} className="debate-card">
              <div className="debate-card-header">
                <span
                  className="module-number-tag"
                  style={{ background: "rgba(5, 150, 105, 0.1)", color: "#047857" }}
                >
                  Topic {topic.number}
                </span>
                <span className="pdf-icon-badge" style={{ background: "#ecfdf5", color: "#047857" }}>
                  Page {topic.page}
                </span>
              </div>

              <h3 className="debate-card-title">{topic.title}</h3>

              <div className="debate-card-actions" style={{ marginTop: "auto", paddingTop: "12px" }}>
                <button
                  type="button"
                  className="btn-primary-view"
                  onClick={() => setViewerPage(topic.page)}
                >
                  <Eye size={15} /> Open Page {topic.page}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Interactive PDF Viewer Modal */}
      {viewerPage !== null && (
        <div
          className="pdf-modal-overlay"
          onClick={() => {
            setViewerPage(null);
            setIsFullscreen(false);
          }}
        >
          <div
            className={`pdf-modal-container${isFullscreen ? " fullscreen-modal" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pdf-modal-header">
              <div className="pdf-modal-title-area">
                <BookOpen size={20} color="#eba925" />
                <h3 className="pdf-modal-title">
                  Storytelling Competition Guide (Part 1) — Page {viewerPage}
                </h3>
              </div>

              <div className="pdf-modal-controls">
                <a
                  href={activePdfUrl}
                  download={PDF_FILENAME}
                  className="pdf-control-btn"
                >
                  <Download size={15} /> Download
                </a>
                <a
                  href={activePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pdf-control-btn"
                >
                  <ExternalLink size={15} /> New Tab
                </a>
                <button
                  type="button"
                  className="pdf-control-btn"
                  onClick={() => setIsFullscreen((prev) => !prev)}
                  title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                >
                  {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                </button>
                <button
                  type="button"
                  className="pdf-close-btn"
                  onClick={() => {
                    setViewerPage(null);
                    setIsFullscreen(false);
                  }}
                  title="Close"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="pdf-modal-body">
              <iframe
                key={activePdfUrl}
                src={activePdfUrl}
                title="Storytelling Competition Guide Part 1 PDF"
                className="pdf-iframe"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
