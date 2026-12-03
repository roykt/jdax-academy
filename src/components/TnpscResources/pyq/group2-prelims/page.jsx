import ExamPaperLoader from "../../../ExamPaperLoader";
import { useExamPapers, paperYears } from "../../../../api/examPapers";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  Download,
  BookOpen,
  Clock,
  FileText,
  CheckCircle,
} from "lucide-react";
import React, { useState } from "react";
import Footer from "../../../Footer";

function YearAccordion({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg border-2 border-slate-200 hover:border-blue-400 transition-all duration-300 overflow-hidden">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="w-full p-6 flex items-center justify-between gap-4 text-left"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-lg">
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-2xl font-bold text-slate-900">
                GROUP 2 & 2A Prelims {item.year}
              </h3>
              {item.status === "latest" && (
                <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold rounded-full">
                  LATEST
                </span>
              )}
            </div>
            <p className="text-slate-600">Previous Year Question Papers</p>
          </div>
        </div>
        <ChevronDown
          className={`w-6 h-6 text-blue-600 transition-transform duration-300 flex-shrink-0 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="px-6 pb-6 border-t border-slate-100">
          <div className="pt-4 grid sm:grid-cols-2 gap-3">
            {item.papers.map((paper, i) => (
              <a
                key={i}
                href={paper.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 px-4 py-3 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-all duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-sm font-medium text-slate-800">
                    {paper.label}
                  </span>
                </div>
                <Download className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform flex-shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Group2PrelimsPYQPage() {
  const { papers, loading, error } = useExamPapers("tnpsc", "prelims", "group-2");
  const years = paperYears(papers);
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <section className="relative py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
              style={{
                background: "linear-gradient(to right, #3b82f6, #6366f1)",
                width: `${Math.random() * 200 + 100}px`,
                height: `${Math.random() * 200 + 100}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-600 mb-6 flex-wrap">
            <Link
              to="/resource/tnpsc-page"
              className="hover:text-blue-600 transition-colors"
            >
              TNPSC Resources
            </Link>
            <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
            <Link
              to="/resource/tnpsc-pyq"
              className="hover:text-blue-600 transition-colors"
            >
              PYQ Papers
            </Link>
            <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
            <span className="text-slate-900 font-medium">
              GROUP 2 & 2A Prelims
            </span>
          </div>

          {/* Title */}
          <div className="flex items-center gap-4 mb-6">
            <div className="p-4 bg-blue-100 rounded-xl">
              <BookOpen className="w-10 h-10 text-blue-600" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                GROUP 2 & 2A Prelims PYQs
              </h1>
              <p className="text-lg text-slate-600 mt-2">
                Non-Interview Posts - Preliminary Examination
              </p>
            </div>
          </div>

          {/* Paper Details */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-blue-500">
              <div className="flex items-center gap-2 text-slate-600 mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">Duration</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">3 Hours</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-indigo-500">
              <div className="flex items-center gap-2 text-slate-600 mb-1">
                <FileText className="w-4 h-4" />
                <span className="text-sm font-medium">Total Marks</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">300</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-purple-500">
              <div className="flex items-center gap-2 text-slate-600 mb-1">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Questions</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">200 MCQs</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-red-500">
              <div className="flex items-center gap-2 text-slate-600 mb-1">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                <span className="text-sm font-medium">Negative Marking</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">1/3</p>
            </div>
          </div>
        </div>
      </section>

      {/* Papers Section */}
      <section className="py-8 px-4 pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-4">
            {loading ? <ExamPaperLoader /> : error ? <p>Unable to load papers.</p> : years.length === 0 ? <p>No papers available.</p> : years.map((item, index) => (
              <YearAccordion key={index} item={item} />
            ))}
          </div>

          {/* Tips Section */}
          <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              How to Use These Papers Effectively
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-5 shadow-md">
                <div className="text-3xl mb-3">⏱️</div>
                <h4 className="font-bold text-slate-900 mb-2">
                  Timed Practice
                </h4>
                <p className="text-sm text-slate-600">
                  Solve papers in exactly 3 hours to simulate exam conditions
                  and improve time management.
                </p>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-md">
                <div className="text-3xl mb-3">📊</div>
                <h4 className="font-bold text-slate-900 mb-2">
                  Analyze Patterns
                </h4>
                <p className="text-sm text-slate-600">
                  Identify recurring topics and question types to focus your
                  preparation strategically.
                </p>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-md">
                <div className="text-3xl mb-3">🔄</div>
                <h4 className="font-bold text-slate-900 mb-2">
                  Regular Revision
                </h4>
                <p className="text-sm text-slate-600">
                  Revisit papers multiple times to reinforce concepts and
                  improve accuracy.
                </p>
              </div>
            </div>
          </div>

          {/* Back Button */}
          <div className="mt-8 text-center">
            <Link
              to="/resource/tnpsc-page"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-medium transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to All PYQ Papers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
