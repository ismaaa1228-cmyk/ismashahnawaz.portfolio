import SectionTitle from "../components/section-title";
import { motion } from "framer-motion";

export default function AboutOurApps() {
    const sectionData = [
        {
            title: "Programming Languages",
            skills: [{name: "Java", percentage: 85}, {name: "Python", percentage: 80}, {name: "C++", percentage: 75}, {name: "TypeScript", percentage: 80}],
            image: "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/flashEmoji.png",
        },
        {
            title: "Web Development",
            skills: [{name: "React.js", percentage: 85}, {name: "HTML/CSS", percentage: 90}, {name: "JavaScript", percentage: 85}, {name: "Bootstrap", percentage: 80}],
            image: "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/colorsEmoji.png",
        },
        {
            title: "AI & Machine Learning",
            skills: [{name: "Image Processing", percentage: 75}, {name: "ML Fundamentals", percentage: 70}, {name: "Feature Extraction", percentage: 75}, {name: "Data Analysis", percentage: 70}],
            image: "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/puzzelEmoji.png",
        },
    ];
    return (
        <section className="flex flex-col items-center" id="about">
            <SectionTitle title="About Me" description="Detail-oriented Computer Science undergraduate with strong proficiency in programming, web development, and AI-based solutions." />
            <motion.div className="max-w-4xl mx-auto mt-10 p-8 rounded-lg border border-slate-700 bg-slate-900/50"
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 70, mass: 1 }}
            >
                <p className="text-slate-300 leading-relaxed text-base">
                    I am a passionate Computer Science undergraduate at NUML Rawalpindi with expertise in full-stack development, AI/ML integration, and graphic design. I thrive in collaborative environments and am dedicated to creating innovative solutions that solve real-world problems. My technical foundation combines programming excellence with creative problem-solving capabilities.
                </p>
            </motion.div>
            <SectionTitle className="mt-16" title="My Skills" description="Proficient in programming, web and mobile app development, backend services, and databases." />
            <div className="relative max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 px-8 md:px-0 mt-12">
                {sectionData.map((category, categoryIndex) => (
                    <motion.div key={category.title} className="p-6 border border-slate-700 rounded-lg hover:border-indigo-600/50 transition"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: `${categoryIndex * 0.15}`, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <div className="size-10 p-2 bg-indigo-600/20 border border-indigo-600/30 rounded mb-4">
                            <img src={category.image} alt="" />
                        </div>
                        <h3 className="text-base font-medium text-slate-200 mb-4">{category.title}</h3>
                        <div className="space-y-3">
                            {category.skills.map((skill, idx) => (
                                <div key={idx} className="space-y-1">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-300">{skill.name}</span>
                                        <span className="text-indigo-400 text-xs font-semibold">{skill.percentage}%</span>
                                    </div>
                                    <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                                        <motion.div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.percentage}%` }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.3 + idx * 0.1, duration: 1 }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}