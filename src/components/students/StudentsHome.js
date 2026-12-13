import React from "react";
import { Link } from "react-router-dom";
import { Folder, ArrowRight, Sparkles, FileText, Award, BookOpen } from "lucide-react";
import "./Debate2026Page.css";

export default function StudentsHome() {
  const classes = [
    "class-1",
    "class-2",
    "class-3",
    "class-4",
    "class-5",
    "class-6",
    "class-7",
    "class-8",
    "class-9",
  ];

  return (
    <div className="container">
      <h1 className="heading">Students Portal</h1>

      <p className="para">
        Select your class to explore roleplays, activities, skits, and stories.
      </p>

      {/* CLASS CURRICULUM CARDS */}
      <div className="cards">
        {classes.map((cls) => (
          <Link key={cls} to={`/students/${cls}`} className="card">
            <h2>{cls.replace("-", " ").toUpperCase()}</h2>
          </Link>
        ))}
      </div>

      {/* OTHER MATERIALS SECTION */}
      <section className="other-materials-section">
        <div className="other-materials-header">
          <div>
            <h2 className="other-materials-title">
              <Folder size={26} color="#0D2D59" /> Other Materials
            </h2>
            <p className="other-materials-subtitle">
              Specialized learning directories, competition preparation, and supplementary resources.
            </p>
          </div>
          <Link
            to="/students/other-materials"
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "var(--primary)",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "4px"
            }}
          >
            <span>View All</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="other-materials-grid">
          {/* PICTURE DESCRIPTION COMPETITION CARD (2ND & 3RD CLASS) */}
          <Link
            to="/students/other-materials/picture-description"
            className="directory-card"
          >
            <div className="directory-badge-bar">
              <div
                className="directory-icon-box"
                style={{ color: "#7c3aed", background: "rgba(124, 58, 237, 0.08)" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
              </div>
              <span
                className="directory-tag"
                style={{ background: "rgba(124, 58, 237, 0.12)", color: "#6d28d9" }}
              >
                2nd &amp; 3rd Class • Competition
              </span>
            </div>
            <h3 className="directory-title">Picture Description Competition</h3>
            <p className="directory-desc">
              Picture Description Practice Book for the Picture Description Competition for 2nd and 3rd Class:
              5-step guide, key words, and 15 illustrated picture topics.
            </p>
            <span className="directory-action-link">
              Open Practice Book (19 Pages) →
            </span>
          </Link>

          {/* DEBATE 2026 DIRECTORY CARD */}
          <Link
            to="/students/other-materials/debate-2026"
            className="directory-card"
          >
            <div className="directory-badge-bar">
              <div className="directory-icon-box">
                <Award size={26} />
              </div>
              <span className="directory-tag">
                <Sparkles size={12} style={{ display: "inline", marginRight: "3px" }} />
                5 Modules Available
              </span>
            </div>

            <h3 className="directory-title">Debate 2026</h3>
            <p className="directory-desc">
              Comprehensive 5-module training series and official competition booklet: discovering debate, argument building, language of a debater, rebuttal techniques, and practice topics.
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "13px",
                color: "#64748b",
                marginBottom: "16px"
              }}
            >
              <FileText size={15} color="#0d2d59" />
              <span>5 Module PDFs + Competition Guide</span>
            </div>

            <div className="directory-action-link">
              <span>Open Debate 2026 Directory</span>
              <ArrowRight size={18} />
            </div>
          </Link>

          {/* ENGLISH BOOK DIRECTORY CARD */}
          <Link
            to="/students/other-materials/english-book"
            className="directory-card"
          >
            <div className="directory-badge-bar">
              <div className="directory-icon-box" style={{ color: "#2563eb", background: "rgba(37, 99, 235, 0.08)" }}>
                <BookOpen size={26} />
              </div>
              <span className="directory-tag" style={{ background: "rgba(37, 99, 235, 0.12)", color: "#1d4ed8" }}>
                <Sparkles size={12} style={{ display: "inline", marginRight: "3px" }} />
                Grades 1–5 • 30 Units
              </span>
            </div>

            <h3 className="directory-title">English to Start With</h3>
            <p className="directory-desc">
              Friendly Learning Conversations with Saniya: 30 illustrated real-life conversation units, useful sentences, speaking practice, and fun roleplay activities for everyday English fluency.
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "13px",
                color: "#64748b",
                marginBottom: "16px"
              }}
            >
              <FileText size={15} color="#0d2d59" />
              <span>34 Pages Full-Color Illustrated Book</span>
            </div>

            <div className="directory-action-link">
              <span>Open English Book</span>
              <ArrowRight size={18} />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
