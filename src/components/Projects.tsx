"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PROJECTS = [
  {
    title: "Intrusion Detection System",
    subtitle: "Real Time WhatsApp Alert",
    category: "Cybersecurity & Automation",
    period: "Sep 2025 - Oct 2025",
    tech: ["Python", "OpenCV", "Computer Vision", "Automation"],
    points: [
      "Identified the need for a low-cost, real-time security solution to detect unauthorized intrusions in monitored areas.",
      "Designed and developed an intrusion detection system using Python and OpenCV for real-time video processing.",
      "Implemented motion detection algorithms using background subtraction and contour detection techniques.",
      "Integrated WhatsApp alert notifications to instantly notify users upon detecting an intrusion.",
      "Automated alert generation with timestamped messages to improve response time."
    ],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Fake News Detection using NLP",
    subtitle: "Classification Pipeline",
    category: "AI & Machine Learning",
    period: "Nov 2025 - Dec 2026",
    tech: ["SVM", "KNN", "Random Forest", "Python", "TF-IDF"],
    points: [
      "Developed an NLP-based machine learning system to identify and classify fake news articles with high accuracy.",
      "Applied text preprocessing techniques including tokenization, stop-word removal, and lemmatization.",
      "Implemented and compared classification algorithms including Logistic Regression and Support Vector Machines.",
      "Designed an end-to-end pipeline for data cleaning, feature extraction, and model training.",
      "Optimized algorithms to reduce false positives and improve generalization."
    ],
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "CI/CD Pipeline for Java Microservices",
    subtitle: "DevOps Project",
    category: "Cloud & DevOps",
    period: "Dec 2025 - Jan 2026",
    tech: ["Java", "Maven", "GitHub Actions", "Docker", "Kubernetes", "AWS"],
    points: [
      "Designed and implemented an end-to-end CI/CD pipeline for a Java application.",
      "Automated build, unit testing, Docker image creation, and deployment processes.",
      "Deployed the application on Kubernetes cluster with rolling updates.",
      "Improved deployment reliability and reduced manual errors."
    ],
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=800"
  }
];

const INTERNSHIPS = [
  {
    company: "Larsen & Toubro (L&T)",
    role: "On-Site Internee",
    period: "May 2025 - June 2025 | Rourkela, India",
    points: [
      "Completed an on-site internship at Larsen & Toubro, gaining exposure to enterprise IT systems and industrial software processes.",
      "Gained hands-on exposure to real-world industrial IT systems and enterprise-level software workflows."
    ]
  },
  {
    company: "SAIL ROURKELA STEEL PLANT",
    role: "On-Site Internee",
    period: "May 2024 - June 2024 | Rourkela, India",
    points: [
      "Learned practical applications of computer science concepts in an industrial environment.",
      "Gained exposure to enterprise-level IT workflows and operational systems."
    ]
  }
];

const EDUCATION = [
  {
    degree: "B.Tech in Computer Science",
    institution: "Sambalpur University Institute of Information Technology",
    period: "Nov 2022 - Aug 2026 | Sambalpur, India",
    grade: "CGPA: 7.5/10"
  },
  {
    degree: "Higher Secondary Education (HSC) in Science",
    institution: "D.A.V Public School",
    period: "Apr 2019 - Apr 2021 | Kansbahal, Odisha",
    grade: "Percentage: 70%"
  },
  {
    degree: "Secondary School Certification (SSC)",
    institution: "D.A.V Public School",
    period: "Mar 2019 | Kansbahal, Odisha",
    grade: "Percentage: 82%"
  }
];

const SKILLS = {
  languages: ["Java", "Python", "JavaScript (React, Node.js)", "C/C++", "HTML", "SQL", "Git/GitHub"],
  core: ["Data Structures & Algorithms", "OOPS", "Operating Systems", "DBMS", "Computer Networks"],
  databases: ["MySQL", "PostgreSQL", "SQL Queries", "Indexing", "Normalization"],
  cybersecurity: ["Network Security", "Intrusion Detection (IDS)", "Vulnerability Assessment", "Risk Analysis", "Linux Security", "Firewalls", "Encryption", "Access Control"],
  tools: ["Python Automation", "OpenCV Surveillance", "SIEM Basics", "Cybersecurity Fundamentals"]
};

const SOFT_SKILLS = [
  { name: "Effective Communication", score: 5 },
  { name: "Willingness to Learn", score: 5 },
  { name: "Empathy and Patience", score: 5 },
  { name: "Conflict and Resolution", score: 4 },
  { name: "Attention to Detail", score: 5 },
  { name: "Teamwork", score: 5 },
  { name: "Adaptability", score: 4 }
];

const CERTIFICATIONS = [
  "Cybersecurity Analyst (Forage)",
  "Agile Project Management (HP)",
  "Artificial Intelligence (HP)",
  "Data Science & Analytics (Deloitte)",
  "Amazon Web Services (AWS)"
];

const Tabs = ["Projects", "Experience", "Education", "Skills & Certifications"];

const Projects: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Projects");

  return (
    <section className="relative z-20 min-h-screen bg-[#121212] px-6 py-24 md:px-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-xs uppercase tracking-[0.4em] text-teal-400 font-semibold mb-3">Portfolio Overview</h2>
          <h3 className="text-3xl font-extrabold md:text-5xl uppercase tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/60 mb-6">
            Curated Works & Background
          </h3>
          <p className="text-white/40 max-w-2xl mx-auto font-light text-base md:text-lg leading-relaxed">
            A secure foundation in software engineering, cybersecurity, and data analytics.
          </p>
        </motion.div>

        {/* Dynamic Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 select-none">
          {Tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl border text-sm font-medium uppercase tracking-wider transition-all backdrop-blur-md ${
                activeTab === tab
                  ? "bg-white text-black border-white shadow-xl shadow-white/10 scale-105"
                  : "bg-white/5 text-white/50 border-white/10 hover:border-white/20 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === "Projects" && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {PROJECTS.map((project, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/5 bg-black/40 backdrop-blur-[4px] p-6 transition-all hover:border-white/10 hover:bg-white/5"
                  >
                    <div>
                      <div className="relative h-48 w-full overflow-hidden rounded-2xl mb-6">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 select-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <span className="absolute bottom-4 left-4 text-xs font-semibold uppercase tracking-wider bg-white/10 border border-white/10 text-white px-3 py-1.5 rounded-full backdrop-blur-md">
                          {project.category}
                        </span>
                      </div>
                      
                      <div className="mb-4">
                        <span className="text-xs uppercase tracking-wider text-teal-400 font-medium">{project.period}</span>
                        <h4 className="text-2xl font-bold mt-1 tracking-tight text-white">{project.title}</h4>
                        <p className="text-sm text-white/40 mt-1 uppercase tracking-wide">{project.subtitle}</p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6 select-none">
                        {project.tech.map((t, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] font-medium tracking-wide uppercase bg-white/5 border border-white/5 text-white/50 px-2.5 py-1 rounded-md"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <ul className="space-y-2 mb-6">
                        {project.points.map((pt, idx) => (
                          <li key={idx} className="text-sm text-white/40 font-light flex items-start leading-relaxed">
                            <span className="text-teal-500 mr-2.5 mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-teal-500" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === "Experience" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {INTERNSHIPS.map((intern, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="p-8 bg-black/40 border border-white/5 backdrop-blur-[4px] rounded-3xl flex flex-col justify-between hover:border-white/10 hover:bg-white/5 transition-all"
                  >
                    <div>
                      <span className="text-xs uppercase tracking-[0.3em] font-semibold text-pink-400 mb-2 block">
                        Internship
                      </span>
                      <h4 className="text-2xl font-extrabold tracking-tight text-white mb-1">
                        {intern.company}
                      </h4>
                      <p className="text-sm font-medium uppercase tracking-wider text-white/50 mb-4">
                        {intern.role}
                      </p>
                      <span className="inline-block text-xs text-white/30 uppercase tracking-widest bg-white/5 border border-white/5 px-3 py-1 rounded-md mb-6">
                        {intern.period}
                      </span>
                      <ul className="space-y-3">
                        {intern.points.map((pt, idx) => (
                          <li key={idx} className="text-sm text-white/40 leading-relaxed font-light flex items-start">
                            <span className="text-pink-400 mr-3 mt-1.5 flex-shrink-0 w-1 h-1 bg-pink-400 rounded-full" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === "Education" && (
              <div className="max-w-4xl mx-auto space-y-6">
                {EDUCATION.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-8 bg-black/40 border border-white/5 backdrop-blur-[4px] rounded-3xl flex flex-col md:flex-row md:items-center md:justify-between gap-6 hover:border-white/10 hover:bg-white/5 transition-all"
                  >
                    <div>
                      <span className="text-xs font-semibold tracking-wider text-teal-400 uppercase block mb-1">
                        Academic Milestone
                      </span>
                      <h4 className="text-2xl font-bold tracking-tight text-white mb-2">{edu.degree}</h4>
                      <p className="text-base text-white/50 font-light mb-1">{edu.institution}</p>
                      <span className="text-xs uppercase tracking-widest text-white/30 block">
                        {edu.period}
                      </span>
                    </div>
                    <div className="flex-shrink-0 text-right md:text-right">
                      <span className="text-lg font-semibold bg-white/5 border border-white/5 text-white/70 px-4 py-2 rounded-xl backdrop-blur-md inline-block">
                        {edu.grade}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === "Skills & Certifications" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                {/* Skills Section */}
                <div>
                  <h4 className="text-xl font-bold uppercase tracking-widest text-white mb-8 border-b border-white/5 pb-3">
                    Technical Aptitude
                  </h4>
                  <div className="space-y-6">
                    {Object.entries(SKILLS).map(([cat, list], index) => (
                      <div key={index}>
                        <span className="text-xs uppercase font-semibold tracking-wider text-teal-400 block mb-3">
                          {cat.replace("_", " ")}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {list.map((item, idx) => (
                            <span
                              key={idx}
                              className="text-xs font-medium tracking-wide bg-white/5 border border-white/5 hover:border-white/20 text-white/60 hover:text-white px-3.5 py-2 rounded-xl transition-all select-none"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <h4 className="text-xl font-bold uppercase tracking-widest text-white mt-12 mb-8 border-b border-white/5 pb-3">
                    Personal Attributes
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 select-none">
                    {SOFT_SKILLS.map((skill, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-black/40 border border-white/5 backdrop-blur-[4px] rounded-2xl flex items-center justify-between"
                      >
                        <span className="text-sm text-white/50">{skill.name}</span>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <span
                              key={s}
                              className={`h-2 w-2 rounded-full ${
                                s <= skill.score ? "bg-teal-400" : "bg-white/10"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications Section */}
                <div>
                  <h4 className="text-xl font-bold uppercase tracking-widest text-white mb-8 border-b border-white/5 pb-3">
                    Industry Certifications
                  </h4>
                  <div className="space-y-4">
                    {CERTIFICATIONS.map((cert, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                        className="p-5 bg-black/40 border border-white/5 backdrop-blur-[4px] rounded-2xl flex items-center justify-between gap-4 hover:border-white/10 hover:bg-white/5 transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-semibold bg-pink-400/10 text-pink-400 border border-pink-400/10 h-8 w-8 flex items-center justify-center rounded-xl select-none">
                            {index + 1}
                          </span>
                          <span className="text-sm font-medium text-white/70 tracking-wide">
                            {cert}
                          </span>
                        </div>
                        <span className="text-xs bg-white/5 border border-white/5 text-white/40 px-3 py-1.5 rounded-xl uppercase tracking-wider font-medium select-none">
                          Verified
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <h4 className="text-xl font-bold uppercase tracking-widest text-white mt-12 mb-8 border-b border-white/5 pb-3">
                    Awards
                  </h4>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-6 bg-black/40 border border-white/5 backdrop-blur-[4px] rounded-2xl flex flex-col justify-between hover:border-white/10 hover:bg-white/5 transition-all"
                  >
                    <div>
                      <span className="text-xs uppercase tracking-[0.2em] font-semibold text-teal-400 mb-2 block">
                        Branch Representative of CSE
                      </span>
                      <h5 className="text-lg font-bold tracking-tight text-white mb-3">Cyber-Security Branch Head</h5>
                      <ul className="space-y-2">
                        <li className="text-sm text-white/40 font-light leading-relaxed flex items-start">
                          <span className="text-teal-400 mr-2.5 mt-1.5 flex-shrink-0 w-1 h-1 bg-teal-400 rounded-full" />
                          Managed key stakeholder communication and risk assessment throughout project phases.
                        </li>
                        <li className="text-sm text-white/40 font-light leading-relaxed flex items-start">
                          <span className="text-teal-400 mr-2.5 mt-1.5 flex-shrink-0 w-1 h-1 bg-teal-400 rounded-full" />
                          Proactive approach to team problem-solving and sound decision-making capabilities.
                        </li>
                      </ul>
                    </div>
                  </motion.div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <footer className="mt-32 text-center text-white/20 select-none">
          <p className="text-sm tracking-[0.3em] uppercase">© 2026 SOMUNATH SAHU. ALL RIGHTS RESERVED.</p>
        </footer>
      </div>
    </section>
  );
};

export default Projects;

