import React from "react";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
const TotalViews = ({ totalViews }) => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-fit"
      >
        <div className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-yellow-400/20 px-2.5 py-1 text-xs font-semibold text-yellow-300">
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Total views: {totalViews.toLocaleString()}</span>
        </div>
      </motion.div>
    </>
  );
};

export default TotalViews;
