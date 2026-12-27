"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import HeroSculpture from "./HeroSculpture";

const HeroSection = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delayChildren: 0.3,
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
        },
    };

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
            <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 grid gap-10 lg:grid-cols-2 lg:items-center text-center lg:text-left">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="space-y-7 pt-20 lg:pt-16 min-w-0"
                >
                    {/* Main Heading */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-gray-900 dark:text-white">
                            I Ship Production SaaS — Not Prototypes
                        </h1>
                        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 font-medium">
                            Full-stack developer for US startups. 5 live products shipped solo —
                            multi-tenant SaaS, AI features, and MVPs on Next.js, FastAPI, and Supabase.
                            Clear scope, weekly demos, code you can hand off.
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants} className="flex flex-wrap gap-3 justify-center lg:justify-start">
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                            US timezone-friendly
                        </span>
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                            Replies within 24h
                        </span>
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                            Contract or full-time
                        </span>
                    </motion.div>

                    {/* Current Status */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                            <span className="text-sm sm:text-base text-blue-800 dark:text-blue-300 font-medium text-center">
                                Open for new projects and remote roles
                            </span>
                        </div>
                        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300">
                            From auth and schema design to deploy — I ship end-to-end. You get production code, weekly demos, and a founder who reads Slack.
                        </p>
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start items-center">
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto px-8 sm:px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-base sm:text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-300 text-center"
                        >
                            Discuss Your Project
                        </motion.a>
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto px-6 sm:px-8 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 text-center"
                        >
                            View Projects
                        </motion.a>
                        <motion.a
                            href="/resume.html"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="text-sm sm:text-base font-medium text-blue-700 dark:text-blue-300 underline underline-offset-4 hover:text-blue-800 dark:hover:text-blue-200 transition-colors"
                        >
                            Resume
                        </motion.a>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div variants={itemVariants} className="flex justify-center lg:justify-start space-x-6">
                        {[
                            { icon: Github, href: "https://github.com/mwa-codes", label: "GitHub" },
                            { icon: Linkedin, href: "https://www.linkedin.com/in/mwaqarahmed/", label: "LinkedIn" },
                            { icon: Mail, href: "mailto:m.waqar.ahmed@gmail.com", label: "Email" },
                        ].map(({ icon: Icon, href, label }) => (
                            <motion.a
                                key={label}
                                href={href}
                                whileHover={{ y: -3 }}
                                className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                                aria-label={label}
                            >
                                <Icon size={24} className="text-gray-700 dark:text-gray-300" />
                            </motion.a>
                        ))}
                    </motion.div>

                </motion.div>
                <HeroSculpture />
            </div>
        </section>
    );
};

export default HeroSection;
