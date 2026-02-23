import { useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "../components/section-title";
import ProjectModal from "../components/ProjectModal";

// Autism Images
import autism1 from "../assets/projects/autism/aut 1.jpeg";
import autism2 from "../assets/projects/autism/aut 2.jpeg";
import autism3 from "../assets/projects/autism/aut 3.jpeg";
import autism4 from "../assets/projects/autism/aut 4.jpeg";
import autism5 from "../assets/projects/autism/aut 5.jpeg";
import autism6 from "../assets/projects/autism/aut 6.jpeg";
import autism7 from "../assets/projects/autism/aut 7.jpeg";

// Student Images
import student1 from "../assets/projects/student/std1.jpg";
import student2 from "../assets/projects/student/std2.jpg";
import student3 from "../assets/projects/student/std3.jpg";

// Career Images
import career1 from "../assets/projects/Career/car1.jpg";
import career2 from "../assets/projects/Career/car2.jpg";
import career3 from "../assets/projects/Career/car3.jpg";
import career4 from "../assets/projects/Career/car4.jpg";
import career5 from "../assets/projects/Career/car5.jpg";

// WorldPeas Images
import world1 from "../assets/projects/WorldPeas/w1.jpg";
import world2 from "../assets/projects/WorldPeas/w2.jpg";
import world3 from "../assets/projects/WorldPeas/w3.jpg";
import world4 from "../assets/projects/WorldPeas/w4.jpg";
import world5 from "../assets/projects/WorldPeas/w5.jpg";
import world6 from "../assets/projects/WorldPeas/w6.jpg";

export default function OurLatestCreation() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [selectedProject, setSelectedProject] = useState(null);

    const allProjects = [
        {
            title: "AI-Based Prediction of Autism Spectrum Disorder Using Brain MRI",
            description:
                "Currently working on a research-based AI project focused on early detection of Autism Spectrum Disorder (ASD) using brain MRI scans. The system applies deep learning techniques for classification, integrates Explainable AI (XAI) for transparent predictions, and is being developed as a web-based platform with therapy recommendations.",
            images: [autism1, autism2, autism3, autism4, autism5, autism6, autism7],
            category: "ai",
            tags: ["AI", "ML", "Neural Networks", "Python", "Deep Learning", "Flask", "React.js"],
            features: [
                "sMRI preprocessing",
                "CNN-based classification",
                "Model training & evaluation",
                "Performance visualization"
            ]
        },
        {
            title: "Student Management System",
            description:
                "Full-stack system with authentication, dashboard, and admin panel using React and Firebase.",
            images: [student1, student2, student3],
            category: "web",
            tags: ["React", "Firebase", "Dashboard"],
            features: [
                "Email authentication",
                "Admin panel",
                "Realtime Firestore CRUD",
                "Responsive UI"
            ]
        },
        {
            title: "Career Advisory Platform",
            description:
                "Designed and developed a responsive single-page Career Advisory platform. UI/UX created in Figma and implemented in React with smooth navigation.",
            images: [career1, career2, career3, career4, career5],
            category: "web",
            tags: ["React", "JavaScript", "HTML", "CSS", "Figma", "Netlify"],
            features: [
                "Custom UI/UX design in Figma",
                "Smooth single-page navigation",
                "Responsive layout",
                "Deployed on Netlify"
            ]
        },
        {
            title: "World Peas - Modern E-commerce Shopping App (React + Typescript)",
            description:
                "Developed a production-ready e-commerce web application for fresh produce and groceries, featuring product browsing, cart management, checkout flow, favorites, and order confirmation. Built with a modern React + TypeScript stack, responsive design, animations, and optimized performance using Vite.",
            images: [world1, world2, world3, world4, world5, world6],
            category: "web",
            tags: ["React", "TypeScript", "Vite", "E-commerce"],
            features: [
                "Dynamic product listing",
                "Cart & checkout flow",
                "Favorites system",
                "Optimized performance",
                "Responsive UI"
            ]
        }
    ];

    const categories = [
        { id: "all", label: "All Projects" },
        { id: "web", label: "Web Development" },
        { id: "programming", label: "Programming" },
        { id: "ai", label: "AI & ML" },
        { id: "design", label: "Design" }
    ];

    const filteredProjects =
        activeCategory === "all"
            ? allProjects
            : allProjects.filter(
                  (project) => project.category === activeCategory
              );

    return (
        <section className="flex flex-col items-center py-20" id="creations">
            <SectionTitle
                title="My Portfolio"
                description="Explore my diverse range of programming projects, web development, and creative work."
            />

            {/* Category Buttons */}
            <motion.div
                className="flex flex-wrap justify-center gap-3 mt-10"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 70 }}
            >
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`px-6 py-2 rounded-full transition-all duration-300 ${
                            activeCategory === cat.id
                                ? "bg-indigo-600 text-white"
                                : "border border-slate-600 text-slate-300 hover:border-indigo-600"
                        }`}
                    >
                        {cat.label}
                    </button>
                ))}
            </motion.div>

            {/* Projects Grid */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12 max-w-6xl w-full px-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
            >
                {filteredProjects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        onClick={() => setSelectedProject(project)}
                        initial={{ y: 100, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: index * 0.1,
                            type: "spring",
                            stiffness: 300,
                            damping: 70
                        }}
                        className="cursor-pointer group relative overflow-hidden rounded-xl border border-slate-700 hover:border-indigo-600 transition"
                    >
                        {/* Thumbnail */}
                        <div className="w-full aspect-video bg-slate-900 flex items-center justify-center overflow-hidden rounded-t-xl p-6">
                            <img
                                src={project.images?.[0]}
                                alt={project.title}
                                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                            />
                        </div>

                        {/* Content */}
                        <div className="p-6 bg-gradient-to-t from-slate-900 to-slate-800">
                            <h3 className="text-lg font-semibold text-white mb-2">
                                {project.title}
                            </h3>
                            <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs px-3 py-1 rounded-full bg-indigo-600/20 text-indigo-400 border border-indigo-600/30"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Modal */}
            <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
}