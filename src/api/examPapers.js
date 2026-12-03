import { useEffect, useState } from "react";
import { apiGet } from "./client";

export function paperUrl(id) {
  return /^https?:\/\//i.test(id) ? id : `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
}

export function useExamPapers(examType, stage, group, paper) {
  const [state, setState] = useState({ papers: [], loading: true, error: false });
  useEffect(() => {
    const controller = new AbortController();
    setState({ papers: [], loading: true, error: false });
    apiGet("/api/exam-papers", controller.signal).then((response) => {
      const papers = (response.data || []).filter((item) => item.examType === examType && item.stage === stage && (!group || item.group === group) && (!paper || item.paper === paper));
      setState({ papers, loading: false, error: false });
    }).catch((error) => { if (error.name !== "AbortError") setState({ papers: [], loading: false, error: true }); });
    return () => controller.abort();
  }, [examType, stage, group, paper]);
  return state;
}

export function paperYears(papers) {
  const years = [...new Set(papers.map((item) => item.year))].sort((a, b) => b - a);
  return years.map((year, index) => ({ year, status: index === 0 ? "latest" : "available", papers: papers.filter((item) => item.year === year).map((item) => ({ label: item.label || item.title, link: paperUrl(item.pdfId) })) }));
}
