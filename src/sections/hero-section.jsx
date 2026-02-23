import { ArrowRight, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import TiltedImage from "../components/tilt-image";
import { useState, useEffect } from "react";

function RotatingRoles() {
    const roles = ["Software Developer", "Graphic Designer", "Web Developer", "AI Enthusiast"];
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const textVariants = {
        enter: (direction) => ({
            y: direction > 0 ? 1000 : -1000,
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            y: 0,
            opacity: 1,
        },
        exit: (direction) => ({
            zIndex: 0,
            y: direction < 0 ? 1000 : -1000,
            opacity: 0,
        }),
    };

    return (
        <div className="relative h-8 overflow-hidden">
            <AnimatePresence initial={false} custom={activeIndex} mode="wait">
                <motion.div
                    key={activeIndex}
                    custom={activeIndex}
                    variants={textVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                        y: { type: "spring", stiffness: 300, damping: 30 },
                        opacity: { duration: 0.2 },
                    }}
                    className="absolute w-full text-center"
                >
                    <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent font-semibold text-lg md:text-xl">
                        {roles[activeIndex]}
                    </span>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

export default function HeroSection() {
    return (
        <section id="hero" className="flex flex-col items-center -mt-18">
            <motion.svg className="absolute -z-10 w-full -mt-40 md:mt-0" width="1440" height="676" viewBox="0 0 1440 676" fill="none" xmlns="http://www.w3.org/2000/svg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5}}
            >
                <rect x="-92" y="-948" width="1624" height="1624" rx="812" fill="url(#a)" />
                <defs>
                    <radialGradient id="a" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="rotate(90 428 292)scale(812)">
                        <stop offset=".63" stopColor="#372AAC" stopOpacity="0" />
                        <stop offset="1" stopColor="#372AAC" />
                    </radialGradient>
                </defs>
            </motion.svg>
            <motion.a className="flex items-center mt-48 gap-2 border border-slate-600 text-gray-50 rounded-full px-4 py-2"
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                <div className="size-2.5 bg-green-500 rounded-full animate-pulse"></div>
                <span>Rawalpindi, Pakistan</span>
            </motion.a>
            <motion.h1 className="text-center text-5xl leading-[68px] md:text-6xl md:leading-[70px] mt-4 font-semibold max-w-2xl"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
            >
                Isma Shahnawaz
            </motion.h1>
            <motion.p className="text-center text-lg md:text-xl mt-2 text-indigo-400 font-semibold"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                whileHover={{ scale: 1.05, color: "#a78bfa" }}
            >
                Developer & Graphic Designer
            </motion.p>
            <motion.div className="mt-4"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                <RotatingRoles />
            </motion.div>
            <motion.p className="text-center text-sm text-slate-400 max-w-lg mt-3"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                Computer Science Undergraduate from NUML Rawalpindi
            </motion.p>
            <motion.div className="flex items-center gap-4 mt-8 flex-wrap justify-center"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                <a href="mailto:ismashahnawaz98@gmail.com" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 transition text-white active:scale-95 rounded-lg px-7 h-11">
                    Get in Touch
                    <ArrowRight className="size-5" />
                </a>
                <a href="#contact" className="border border-indigo-400 text-indigo-400 active:scale-95 hover:bg-indigo-400/10 transition rounded-lg px-8 h-11 flex items-center gap-2">
                    <Download className="size-5" />
                    Download Resume
                </a>
            </motion.div>
            <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl w-full"
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring", stiffness: 280, damping: 70, mass: 1 }}
            >
                <div className="text-center p-4 border border-slate-700 rounded-lg hover:border-indigo-600 transition">
                    <div className="text-3xl md:text-4xl font-bold text-indigo-400">8+</div>
                    <p className="text-slate-400 text-sm mt-2">Projects Delivered</p>
                </div>
                <div className="text-center p-4 border border-slate-700 rounded-lg hover:border-indigo-600 transition">
                    <div className="text-3xl md:text-4xl font-bold text-indigo-400">3.68</div>
                    <p className="text-slate-400 text-sm mt-2">Current GPA</p>
                </div>
                <div className="text-center p-4 border border-slate-700 rounded-lg hover:border-indigo-600 transition">
                    <div className="text-3xl md:text-4xl font-bold text-indigo-400">10+</div>
                    <p className="text-slate-400 text-sm mt-2">Technologies</p>
                </div>
                <div className="text-center p-4 border border-slate-700 rounded-lg hover:border-indigo-600 transition">
                    <div className="text-3xl md:text-4xl font-bold text-indigo-400">100%</div>
                    <p className="text-slate-400 text-sm mt-2">Dedication</p>
                </div>
            </motion.div>
            <TiltedImage />
        </section>
    );
}