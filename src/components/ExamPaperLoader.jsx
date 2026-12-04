import { motion, useReducedMotion } from "framer-motion";
import { FileText } from "lucide-react";

export default function ExamPaperLoader({ label = "Loading exam papers", large = false }) {
  const reducedMotion = useReducedMotion();

  return (
    <div role="status" aria-label={label} className={`flex flex-col items-center justify-center gap-4 py-10 ${large ? "min-h-64" : "min-h-48"}`}>
      <div aria-hidden="true" className={`relative flex items-center justify-center ${large ? "h-28 w-28" : "h-24 w-24"}`}>
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-blue-100 border-t-blue-500"
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"
          animate={reducedMotion ? undefined : { y: [0, -5, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <FileText className="h-8 w-8" />
        </motion.div>
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
