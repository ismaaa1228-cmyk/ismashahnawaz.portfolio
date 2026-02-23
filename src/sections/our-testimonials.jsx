import SectionTitle from "../components/section-title";
import { motion } from "framer-motion";

export default function OurTestimonials() {
    const educationData = [
        { 
            title: "BS Computer Science", 
            institution: "National University of Modern Languages (NUML), Rawalpindi", 
            period: "2022 - Present",
            details: "6th Semester Completed | Current GPA: 3.68 | Focus: AI/ML & Web Development"
        },

         { 
            title: "Intermediate in Medical Science", 
            institution: "Govt Girls High School, Rawalpindi", 
            period: "2019 - 2021",
            details: "Grade obtained: A: 84% | Focus: Pre-Medical subjects with strong foundation in Biology and Chemistry"
        },

         { 
            title: "Matriculation in Science", 
            institution: "Federal Board of Intermediate and Secondary Education", 
            period: "2017 - 2019",
            details: "Grade obtained: A | Focus: Science subjects with strong foundation in Physics, Chemistry, and Biology"
        },
    ];

    const experienceData = [
        {
            role: "Full Stack Developer",
            company: "Academic & Personal Projects",
            period: "2023 - Present",
            description: "Developed 8+ projects using React, Java, Python, and modern web technologies"
        },
        {
            role: "AI & ML Researcher",
            company: "NUML Rawalpindi",
            period: "2024 - Present",
            description: "Working on Autism Prediction System using sMRI data and neural networks"
        },
        {
            role: "Graphic Designer",
            company: "Freelance",
            period: "2023 - Present",
            description: "Creating professional UI/UX designs, branding, and digital artwork"
        },
    ];

    const skillsData = [
        { category: "Programming Languages", skills: "Java, Python, C++, TypeScript, JavaScript, SQL" },
        { category: "Web Development", skills: "React.js, HTML5, CSS3, Bootstrap, Tailwind CSS" },
        { category: "AI & Machine Learning", skills: "Neural Networks, Image Processing, Feature Extraction, TensorFlow" },
        { category: "Databases", skills: "MySQL, MongoDB, SQL Server" },
        { category: "Design & Tools", skills: "UI/UX Design, Canva, Figma, GitHub, Visual Studio" },
        { category: "Other Skills", skills: "Problem Solving, Data Analysis, API Integration, System Design" },
    ];

    return (
        <section className="flex flex-col items-center" id="resume">
            <SectionTitle title="Resume" description="Education, experience, and professional background" />
            
            <div className="max-w-5xl mx-auto w-full mt-12">
                {/* Education Section */}
                <motion.div className="mb-16"
                    initial={{ y: 100, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 300, damping: 70 }}
                >
                    <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
                        <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                        Education
                    </h3>
                    <div className="space-y-6 px-4">
                        {educationData.map((edu, index) => (
                            <motion.div
                                key={index}
                                className="p-6 border border-slate-700 rounded-lg hover:border-indigo-600/50 transition bg-slate-900/30"
                                initial={{ x: -50, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="text-lg font-semibold text-white">{edu.title}</h4>
                                        <p className="text-indigo-400 text-sm mt-1">{edu.institution}</p>
                                        <p className="text-slate-400 text-sm mt-2">{edu.details}</p>
                                    </div>
                                    <span className="text-slate-500 text-sm whitespace-nowrap ml-4">{edu.period}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Experience Section */}
                <motion.div className="mb-16"
                    initial={{ y: 100, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 70 }}
                >
                    <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
                        <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                        Experience
                    </h3>
                    <div className="space-y-6 px-4">
                        {experienceData.map((exp, index) => (
                            <motion.div
                                key={index}
                                className="p-6 border border-slate-700 rounded-lg hover:border-indigo-600/50 transition bg-slate-900/30"
                                initial={{ x: -50, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="text-lg font-semibold text-white">{exp.role}</h4>
                                        <p className="text-indigo-400 text-sm mt-1">{exp.company}</p>
                                        <p className="text-slate-400 text-sm mt-2">{exp.description}</p>
                                    </div>
                                    <span className="text-slate-500 text-sm whitespace-nowrap ml-4">{exp.period}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Skills Section */}
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 70 }}
                >
                    <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
                        <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                        Core Competencies
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4">
                        {skillsData.map((item, index) => (
                            <motion.div
                                key={index}
                                className="p-6 border border-slate-700 rounded-lg hover:border-indigo-600/50 transition bg-slate-900/30"
                                initial={{ y: 50, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <h4 className="text-white font-semibold mb-3">{item.category}</h4>
                                <p className="text-slate-400 text-sm">{item.skills}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}