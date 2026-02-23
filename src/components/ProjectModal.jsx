import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectModal({ project, onClose }) {
  const [current, setCurrent] = useState(0);
  const images = project?.images || [];

  useEffect(() => {
    if (project) document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, [project]);

  useEffect(() => {
    setCurrent(0); // Reset slider when opening new project
  }, [project]);

  if (!project) return null;

  const prev = () =>
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  const next = () =>
    setCurrent((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center px-4 py-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-slate-900 text-white w-full max-w-7xl rounded-2xl shadow-2xl overflow-hidden grid lg:grid-cols-2"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
        >
          {/* LEFT SIDE — IMAGE SLIDER */}
          <div className="relative bg-black flex items-center justify-center p-6">
            <img
              src={images[current]}
              alt={project.title}
              className="max-h-[80vh] max-w-full object-contain rounded-lg"
            />

            {images.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-6 top-1/2 -translate-y-1/2 text-3xl px-3 py-1 bg-black/50 hover:bg-indigo-600 rounded-full"
                >
                  ‹
                </button>

                <button
                  onClick={next}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-3xl px-3 py-1 bg-black/50 hover:bg-indigo-600 rounded-full"
                >
                  ›
                </button>
              </>
            )}

            {/* Dots */}
            <div className="absolute bottom-6 flex gap-2">
              {images.map((_, i) => (
                <div
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-3 h-3 rounded-full cursor-pointer transition ${
                    current === i
                      ? "bg-indigo-500"
                      : "bg-slate-500"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT SIDE — DETAILS */}
          <div className="p-10 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                {project.title}
              </h2>

              <p className="text-slate-300 mb-6 leading-relaxed">
                {project.description}
              </p>

              {project.features && (
                <>
                  <h3 className="font-semibold mb-2 text-indigo-400">
                    Key Features
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-slate-300 mb-6">
                    {project.features.map((f, idx) => (
                      <li key={idx}>{f}</li>
                    ))}
                  </ul>
                </>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 bg-indigo-600/20 text-indigo-400 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg"
                >
                  GitHub
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg"
                >
                  Live Demo
                </a>
              )}

              <button
                onClick={onClose}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-800 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}