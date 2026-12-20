import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { FaTimes, FaFlag, FaRoute, FaTrophy } from 'react-icons/fa';

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    project: {
        title: string;
        description: string;
        fullDescription: string;
        tags: string[];
        image?: string;
        challenge?: string;
        journey?: string;
        victory?: string;
        features: string[];
        technologies: string[];
        challenges?: string[];
        links?: { label: string; href: string }[];
    } | null;
}

export const ProjectModal = ({ isOpen, onClose, project }: ProjectModalProps) => {
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [isOpen, onClose]);

    if (!project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 z-50 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
                        onClick={onClose}
                    >
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="bg-slate-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-700 shadow-2xl"
                        >
                            {/* Header */}
                            <div className="sticky top-0 bg-slate-900 border-b border-slate-800 p-6 flex justify-between items-center z-10">
                                <h2 className="text-3xl font-bold text-slate-100">{project.title}</h2>
                                <button
                                    aria-label="Close"
                                    onClick={onClose}
                                    className="text-slate-400 hover:text-primary transition-colors text-2xl"
                                >
                                    <FaTimes />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                {/* Image */}
                                {project.image && (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-64 object-cover rounded-xl mb-8"
                                    />
                                )}
                                {project.links && project.links.length > 0 && (
                                    <div className="flex flex-wrap gap-3 mb-8">
                                        {project.links.map((l) => (
                                            <a
                                                key={l.href}
                                                href={l.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-4 py-2 rounded-lg border border-primary text-primary hover:bg-primary/10 transition-colors"
                                            >
                                                {l.label} ↗
                                            </a>
                                        ))}
                                    </div>
                                )}

                                {/* Story Arc */}
                                {project.challenge && project.journey && project.victory && (
                                    <div className="mb-8 space-y-6">
                                        {/* The Challenge */}
                                        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                                            <div className="flex items-center gap-3 mb-3">
                                                <FaFlag className="text-red-400 text-2xl" />
                                                <h3 className="text-xl font-bold text-slate-200">The Challenge</h3>
                                            </div>
                                            <p className="text-slate-400 leading-relaxed">{project.challenge}</p>
                                        </div>

                                        {/* The Journey */}
                                        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                                            <div className="flex items-center gap-3 mb-3">
                                                <FaRoute className="text-blue-400 text-2xl" />
                                                <h3 className="text-xl font-bold text-slate-200">The Journey</h3>
                                            </div>
                                            <p className="text-slate-400 leading-relaxed">{project.journey}</p>
                                        </div>

                                        {/* The Victory */}
                                        <div className="bg-slate-800 p-6 rounded-xl border border-primary/30">
                                            <div className="flex items-center gap-3 mb-3">
                                                <FaTrophy className="text-primary text-2xl" />
                                                <h3 className="text-xl font-bold text-primary">The Victory</h3>
                                            </div>
                                            <p className="text-slate-300 leading-relaxed">{project.victory}</p>
                                        </div>
                                    </div>
                                )}

                                {/* Technologies */}
                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-slate-200 mb-3">Technologies Used</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="px-4 py-2 bg-slate-800 text-primary rounded-lg border border-slate-700"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Key Features */}
                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-slate-200 mb-3">Key Features</h3>
                                    <ul className="space-y-2">
                                        {project.features.map((feature, i) => (
                                            <li key={i} className="text-slate-400 flex items-start">
                                                <span className="text-primary mr-2">✓</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Technical Challenges */}
                                {project.challenges && project.challenges.length > 0 && (
                                <div>
                                    <h3 className="text-xl font-bold text-slate-200 mb-3">Technical Obstacles Overcome</h3>
                                    <ul className="space-y-2">
                                        {project.challenges?.map((challenge, i) => (
                                            <li key={i} className="text-slate-400 flex items-start">
                                                <span className="text-primary mr-2">•</span>
                                                {challenge}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
