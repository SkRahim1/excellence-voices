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
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import "./Debate2026Page.css";

const PDF_URL = `${process.env.PUBLIC_URL || ""}/Excellence_Picture_Description_Practice_Book_Classes_2-3.pdf`;
const PDF_FILENAME = "Excellence_Picture_Description_Practice_Book_Classes_2-3.pdf";

const FIVE_STEPS = [
  { step: 1, title: "Look and Understand", detail: "Observe the whole picture carefully." },
  { step: 2, title: "Identify the Main Things", detail: "Spot people, places, objects, and actions." },
  { step: 3, title: "Use Key Words", detail: "Pick helpful naming and action words." },
  { step: 4, title: "Make Simple Sentences", detail: "Use starters like 'I can see...' and 'There are...'." },
  { step: 5, title: "Speak or Write in Order", detail: "Follow: place -> people -> activity -> your feeling." },
];

const PICTURE_TOPICS = [
  { number: 1, title: "A Day at the Park", page: 4 },
  { number: 2, title: "My Classroom", page: 5 },
  { number: 3, title: "A Busy Market", page: 6 },
  { number: 4, title: "Family Picnic", page: 7 },
  { number: 5, title: "A Visit to a Farm", page: 8 },
  { number: 6, title: "A Rainy Day", page: 9 },
  { number: 7, title: "At the Bus Stop", page: 10 },
  { number: 8, title: "A Birthday Party", page: 11 },
  { number: 9, title: "At the Zoo", page: 12 },
  { number: 10, title: "A Clean and Green School", page: 13 },
  { number: 11, title: "At the Railway Station", page: 14 },
  { number: 12, title: "A Day at the Beach", page: 15 },
  { number: 13, title: "Our National Flag", page: 16 },
  { number: 14, title: "A Visit to a Library", page: 17 },
  { number: 15, title: "A Healthy Day", page: 18 },
];

export default function PictureDescriptionPage() {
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

  const filteredTopics = PICTURE_TOPICS.filter((topic) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      topic.title.toLowerCase().includes(q) ||
      `picture ${topic.number}`.includes(q) ||
      `page ${topic.page}`.includes(q)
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
        <span className="breadcrumb-active">Picture Description Competition (2nd &amp; 3rd Class)</span>
      </div>

      {/* Hero Banner */}
      <div className="debate-hero-card">
        <div
          className="debate-badge"
          style={{
            background: "rgba(167, 139, 250, 0.22)",
            border: "1px solid rgba(221, 214, 254, 0.45)",
            color: "#f5f3ff",
          }}
        >
          <Award size={15} /> Picture Description Competition • 2nd &amp; 3rd Class
        </div>
        <h1 className="debate-title">Picture Description Practice Book</h1>
        <p className="debate-subtitle">
          Official preparation material for the <strong>Picture Description Competition for 2nd and 3rd Class</strong>.
          Build observation skills, learn useful key words and sentence starters, and practice 15 illustrated picture
          topics with guided descriptions.
        </p>

        <div className="debate-meta-tags">
          <span className="debate-meta-pill">
            <Award size={14} /> Competition: 2nd &amp; 3rd Class
          </span>
          <span className="debate-meta-pill">
            <ImageIcon size={14} /> 15 Picture Topics
          </span>
          <span className="debate-meta-pill">
            <FileText size={14} /> 19 Pages • Illustrated Practice Book
          </span>
          <span className="debate-meta-pill">
            <Sparkles size={14} /> 5-Step Speaking Guide Included
          </span>
        </div>
      </div>

      {/* Featured Book Action Card */}
      <div className="debate-card featured-card" style={{ marginBottom: "28px" }}>
        <div className="debate-card-header">
          <span className="module-number-tag">
            Picture Description Competition • 2nd &amp; 3rd Class
          </span>
          <span className="pdf-icon-badge">
            <FileText size={14} /> PDF • 19 Pages
          </span>
        </div>

        <h2 className="debate-card-title">
          Excellence Picture Description Practice Book (Competition Prep)
        </h2>
        <p className="debate-card-desc">
          Specially recommended for students preparing for the{" "}
          <strong>Picture Description Competition for 2nd and 3rd Class</strong>. Includes a 5-step guide on page 3
          and 15 practice pictures (pages 4–18), each featuring Key Words, Things to Notice, and Sample Descriptions.
        </p>

        <div className="debate-card-actions">
          <button
            type="button"
            className="btn-primary-view"
            onClick={() => setViewerPage(1)}
          >
            <Eye size={16} /> View Practice Book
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

      {/* 5-Step Guide Summary */}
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
              <CheckCircle2 size={18} color="#6d28d9" /> How to Describe a Picture? (5 Steps — Page 3)
            </h3>
            <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: "14px" }}>
              Follow this simple order for the 2nd and 3rd Class Picture Description Competition.
            </p>
          </div>
          <button
            type="button"
            className="btn-secondary-action"
            onClick={() => setViewerPage(3)}
          >
            <Eye size={15} /> View Page 3 Guide
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
            gap: "12px",
          }}
        >
          {FIVE_STEPS.map((item) => (
            <div
              key={item.step}
              style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "12px 14px",
              }}
            >
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#6d28d9", marginBottom: "4px" }}>
                STEP {item.step}
              </div>
              <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "14px", marginBottom: "4px" }}>
                {item.title}
              </div>
              <div style={{ fontSize: "13px", color: "#475569", lineHeight: 1.45 }}>
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls Bar: Title + Search */}
      <div className="debate-controls-bar">
        <div>
          <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 800, color: "var(--primary)" }}>
            15 Picture Practice Topics
          </h2>
          <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#64748b" }}>
            Click any topic to jump straight to that picture page in the practice book.
          </p>
        </div>

        <div className="debate-search-box">
          <Search size={18} className="debate-search-icon" />
          <input
            type="text"
            className="debate-search-input"
            placeholder="Search topic (e.g., Park, Zoo, Rainy)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search picture topics"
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
          No picture topics matched "{searchQuery}".
        </div>
      ) : (
        <div className="debate-grid">
          {filteredTopics.map((topic) => (
            <div key={topic.number} className="debate-card">
              <div className="debate-card-header">
                <span
                  className="module-number-tag"
                  style={{ background: "rgba(124, 58, 237, 0.1)", color: "#6d28d9" }}
                >
                  Picture {topic.number}
                </span>
                <span className="pdf-icon-badge" style={{ background: "#f5f3ff", color: "#6d28d9" }}>
                  Page {topic.page}
                </span>
              </div>

              <h3 className="debate-card-title">{topic.title}</h3>

              <ul className="debate-card-topics">
                <li>
                  <span className="dot">•</span> Key Words &amp; Things to Notice
                </li>
                <li>
                  <span className="dot">•</span> Sample Descriptions for competition practice
                </li>
              </ul>

              <div className="debate-card-actions">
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
                  Picture Description Practice Book (2nd &amp; 3rd Class Competition) — Page {viewerPage}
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
                title="Picture Description Practice Book PDF"
                className="pdf-iframe"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
