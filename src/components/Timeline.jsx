import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Rocket, Target } from "lucide-react";

const timeline = [
  {
    year: "2021",
    icon: GraduationCap,
    title: "B.Tech Biotechnology",
    description:
      "Started my engineering journey while developing analytical and problem-solving skills.",
  },
  {
    year: "2025",
    icon: Briefcase,
    title: "Research Analyst",
    description:
      "Conducted 1500+ expert interviews across healthcare, finance and technology sectors to uncover customer insights.",
  },
  {
    year: "2026",
    icon: Rocket,
    title: "IIT Roorkee",
    description:
      "Pursuing Product Management with Applied AI to transition from research into product strategy.",
  },
  {
    year: "Today",
    icon: Target,
    title: "Building HireMate",
    description:
      "Designing an AI-powered interview platform while preparing for Associate Product Manager roles.",
  },
];

export default function Timeline() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-blue-600 font-semibold tracking-widest uppercase">
            Journey
          </p>

          <h2 className="text-5xl font-bold mt-4">
            My Career Timeline
          </h2>

          <p className="text-slate-500 mt-6 max-w-2xl mx-auto">
            Every experience has shaped the way I think about products,
            users and solving meaningful problems.
          </p>
        </motion.div>

        <div className="relative">

          <div className="absolute left-6 top-0 bottom-0 w-1 bg-slate-200 rounded-full"></div>

          <div className="space-y-16">

            {timeline.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative flex gap-8"
                >
                  <div className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-lg">
                    <Icon size={22} />
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 w-full hover:shadow-xl transition">

                    <span className="text-blue-600 font-bold">
                      {item.year}
                    </span>

                    <h3 className="text-2xl font-bold mt-2">
                      {item.title}
                    </h3>

                    <p className="text-slate-600 mt-4 leading-7">
                      {item.description}
                    </p>

                  </div>
                </motion.div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}