import { motion } from "framer-motion";
import {
  Upload,
  FileSearch,
  MessageSquare,
  Brain,
  BarChart3,
  Trophy,
} from "lucide-react";

const flow = [
  {
    icon: Upload,
    title: "Upload Resume",
    description: "Candidate uploads their resume and selects the target role.",
  },
  {
    icon: FileSearch,
    title: "Resume Analysis",
    description: "HireMate evaluates ATS compatibility and key improvements.",
  },
  {
    icon: MessageSquare,
    title: "AI Mock Interview",
    description: "Personalized interview questions are generated based on the chosen role.",
  },
  {
    icon: Brain,
    title: "AI Feedback",
    description: "The platform scores communication, confidence and answer quality.",
  },
  {
    icon: BarChart3,
    title: "Progress Dashboard",
    description: "Performance trends and weak areas are tracked across attempts.",
  },
  {
    icon: Trophy,
    title: "Interview Ready",
    description: "Candidate improves through continuous practice and measurable progress.",
  },
];

export default function UserFlow() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.3em] text-blue-600 font-semibold">
            User Journey
          </p>

          <h2 className="text-5xl font-bold mt-4">
            How HireMate Works
          </h2>

          <p className="mt-6 text-slate-600 text-lg max-w-3xl mx-auto">
            A simplified journey showing how users move from uncertainty to interview readiness through AI-powered coaching.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {flow.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="relative bg-slate-50 border border-slate-200 rounded-3xl p-8 shadow-md"
              >
                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  {index + 1}
                </div>

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white mb-6">
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {step.title}
                </h3>

                <p className="text-slate-600 leading-7">
                  {step.description}
                </p>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}