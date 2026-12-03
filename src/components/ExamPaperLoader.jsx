import { motion, useReducedMotion } from "framer-motion";
import { FileText } from "lucide-react";

export default function ExamPaperLoader() {
  const reducedMotion = useReducedMotion();

  return (
    <div role="status" aria-label="Loading exam papers" className="flex min-h-48 flex-col items-center justify-center gap-4 py-10">
      <div aria-hidden="true" className="relative flex h-24 w-24 items-center justify-center">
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
      <span className="sr-only">Loading exam papers</span>
    </div>
  );
}
