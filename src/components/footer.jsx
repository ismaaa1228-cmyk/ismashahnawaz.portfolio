import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";

export default function Footer() {
    const contactLinks = [
        { icon: Mail, label: "Email", value: "ismashahnawaz98@gmail.com", href: "mailto:ismashahnawaz98@gmail.com" },
        { icon: MapPin, label: "Location", value: "Rawalpindi, Pakistan", href: "https://maps.google.com/?q=Rawalpindi,Pakistan" },
    ];

    const socialLinks = [
        { name: "LinkedIn", url: "#", icon: "🔗" },
        { name: "GitHub", url: "#", icon: "⚙️" },
        { name: "Email", url: "mailto:ismashahnawaz98@gmail.com", icon: "✉️" },
    ];

    return (
        <motion.footer className="px-6 md:px-16 lg:px-24 xl:px-32 w-full text-slate-400 mt-40 border-t border-slate-700"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
        >
            <div className="py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-6">Get in Touch</h3>
                        <div className="space-y-4">
                            {contactLinks.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <motion.a
                                        key={index}
                                        href={item.href}
                                        className="flex items-center gap-3 group"
                                        initial={{ x: -20, opacity: 0 }}
                                        whileInView={{ x: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-indigo-600/20 border border-indigo-600/30 flex items-center justify-center group-hover:border-indigo-600 transition">
                                            <Icon className="w-5 h-5 text-indigo-400" />
                                        </div>
                                        <div>
                                            <p className="text-slate-400 text-xs">{item.label}</p>
                                            <p className="text-white text-sm hover:text-indigo-400 transition">{item.value}</p>
                                        </div>
                                    </motion.a>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white text-lg font-semibold mb-6">About</h3>
                        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                            Computer Science undergraduate passionate about building innovative solutions through web development and AI. Always eager to learn and collaborate.
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.url}
                                    className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-700 hover:border-indigo-600 flex items-center justify-center transition text-lg"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-6 border-t border-slate-700 flex flex-col sm:flex-row justify-between items-center text-sm">
                <p>© 2026 Isma Shahnawaz. All Rights Reserved.</p>
                <p>Crafted with passion for the web</p>
            </div>
        </motion.footer>
    );
}
