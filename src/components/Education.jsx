import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, ExternalLink, School } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function Education() {
  const { education } = portfolioData;
  const { bca, classXII, classX, certification } = education;
  const certifications =
    education.certifications && education.certifications.length > 0
      ? education.certifications
      : certification
      ? [certification]
      : [];

  return (
    <section id="education" className="py-16 md:py-24 bg-surface/30 border-y border-border">
      <div className="page-container">
        <SectionHeading
          number="06"
          title="Education & certification"
          intro="Academic degree in computer applications, foundational schooling, and certified full-stack engineering training."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): BCA Degree & Schooling */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Large BCA Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="p-5 sm:p-8 rounded-[20px] editorial-card relative group"
            >
              {/* Architectural registration marks */}
              <span className="absolute top-2.5 right-2.5 font-mono text-[10px] text-border/60 group-hover:text-accent/60 select-none pointer-events-none transition-colors" aria-hidden="true">+</span>
              <span className="absolute bottom-2.5 right-2.5 font-mono text-[10px] text-border/60 group-hover:text-accent/60 select-none pointer-events-none transition-colors" aria-hidden="true">+</span>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-3 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-surface-2 border border-border">
                    <GraduationCap className="w-5 h-5 text-muted" strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-muted uppercase tracking-wider block">
                      Undergraduate Degree
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold font-heading text-text">
                      {bca.degree}
                    </h3>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-sm font-mono text-muted">
                  <Calendar className="w-3.5 h-3.5 text-muted" strokeWidth={1.5} />
                  <span>{bca.period}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <p className="text-sm text-body font-medium">
                  {bca.institution}
                </p>
                {bca.cgpa && (
                  <span className="px-2.5 py-1 rounded-md bg-surface-2 border border-border text-xs font-mono font-semibold text-accent">
                    {bca.cgpa}
                  </span>
                )}
              </div>

              <div>
                <span className="text-sm font-mono text-text block mb-2 font-semibold">
                  Key Academic Coursework:
                </span>
                <div className="flex flex-wrap gap-2">
                  {bca.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 rounded-lg bg-surface-2 border border-border text-xs font-mono text-muted"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* 2. Compact One-Line Cards for Class XII and Class X */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="space-y-3"
            >
              <div className="p-4 rounded-xl bg-surface border border-border flex items-center gap-3 text-sm text-muted">
                <School className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />
                <span>{classXII.text}</span>
              </div>

              <div className="p-4 rounded-xl bg-surface border border-border flex items-center gap-3 text-sm text-muted">
                <School className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />
                <span>{classX.text}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column (5 cols): Certification Cards */}
          <div className="lg:col-span-5 space-y-5">
            {certifications.map((cert, cIdx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + cIdx * 0.08 }}
                className="p-5 sm:p-7 rounded-[20px] editorial-card flex flex-col justify-between relative group"
              >
                {/* Architectural registration marks */}
                <span className="absolute top-2.5 right-2.5 font-mono text-[10px] text-border/60 group-hover:text-accent/60 select-none pointer-events-none transition-colors" aria-hidden="true">+</span>
                <span className="absolute bottom-2.5 right-2.5 font-mono text-[10px] text-border/60 group-hover:text-accent/60 select-none pointer-events-none transition-colors" aria-hidden="true">+</span>
                <div>
                  <div className={`flex items-center justify-between gap-2 ${cert.issuer || cert.description ? 'mb-4 pb-3 border-b border-border' : ''}`}>
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-surface-2 border border-border">
                        <Award className="w-5 h-5 text-muted" strokeWidth={1.5} />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-muted font-semibold uppercase tracking-wider block">
                          Professional Certification
                        </span>
                        <h3 className="text-lg font-bold font-heading text-text">
                          {cert.title}
                        </h3>
                      </div>
                    </div>

                    <span className="text-sm font-mono text-muted shrink-0">
                      {cert.year}
                    </span>
                  </div>

                  {cert.issuer && (
                    <div className="text-sm font-mono text-muted mb-3 font-semibold">
                      Issued by {cert.issuer}
                    </div>
                  )}

                  {cert.description && (
                    <p className="text-sm text-body leading-relaxed mb-5">
                      {cert.description}
                    </p>
                  )}
                </div>

                {cert.credentialUrl && (
                  <div className="pt-4 border-t border-border">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-mono font-medium text-accent hover:text-accent-hover underline underline-offset-[3px] transition-colors"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="w-3.5 h-3.5 text-muted" strokeWidth={1.5} />
                    </a>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
