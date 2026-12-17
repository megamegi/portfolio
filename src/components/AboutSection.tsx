import { motion } from 'framer-motion';
import { Award, Github, GraduationCap, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#D4A24E]">
              01 // About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Bridging{' '}
              <span className="text-metallic">Infrastructure</span>, Web &amp; AI.
            </h2>

            {/* Portrait Card */}
            <div className="metallic-border group relative mt-6 overflow-hidden rounded-3xl bg-[#141416]">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div>
                    <p className="font-display text-lg font-bold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F0CA7A]">
                      IT · Software Engineer · AI
                    </p>
                  </div>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3.5 py-1.5 font-mono text-[11px] text-zinc-200 backdrop-blur-md transition-colors hover:border-[#D4A24E]/60 hover:text-[#F0CA7A]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>@megamegi</span>
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-6 text-base leading-relaxed text-zinc-400">
              Halo, saya{' '}
              <strong className="font-medium text-zinc-100">{PROFILE.name}</strong>,
              lulusan S1 Informatika dari{' '}
              <strong className="font-medium text-zinc-100">
                {PROFILE.education.institution}
              </strong>
              . Sehari-hari saya banyak mengerjakan pengembangan web, urusan server
              dan infrastruktur IT, serta proyek berbasis AI dan data.
            </p>

            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Beberapa hal yang sudah saya kerjakan mulai dari menjalankan server
              Linux 24/7 untuk otomasi operasional, magang mengelola database
              batubara di Kementerian ESDM (PSDMBP Bandung), sampai menerbitkan
              riset Computer Vision (YOLOv8) di IEEE &amp; Scopus. Buat saya,
              sistem yang bagus itu simpel: jalan stabil dan benar-benar membantu
              pekerjaan.
            </p>

            {/* Education Card */}
            <div className="metallic-border mt-8 rounded-2xl bg-[#141416] p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4A24E]/30 bg-[#D4A24E]/10 text-[#F0CA7A]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A24E]">
                    Education · {PROFILE.education.period}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {PROFILE.education.degree}
                  </h3>
                  <p className="text-sm text-zinc-400">
                    {PROFILE.education.institution} · GPA {PROFILE.education.gpa}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Credentials & Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-white/[0.08] bg-[#131315] p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.07] pb-4">
                <div className="flex items-center gap-2.5">
                  <Award className="h-5 w-5 text-[#D4A24E]" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Certifications, Publication &amp; Milestones
                  </h3>
                </div>
                <Terminal className="h-4 w-4 text-zinc-500" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {PROFILE.credentials.map((cred, idx) => (
                  <div
                    key={cred.title}
                    className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors duration-200 hover:border-[#D4A24E]/35 hover:bg-white/[0.04]"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                      0{idx + 1}
                    </p>
                    <h4 className="mt-1.5 font-display text-sm font-semibold text-zinc-100 group-hover:text-[#F0CA7A]">
                      {cred.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {cred.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
