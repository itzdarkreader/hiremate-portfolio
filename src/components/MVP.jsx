import { motion } from "framer-motion";
import {
  FileText,
  MessageSquare,
  Brain,
  BarChart3,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "AI Resume Analyzer",
    description:
      "Analyze resumes for ATS compatibility, missing keywords and improvement suggestions.",
    badge: "Must Have",
  },
  {
    icon: MessageSquare,
    title: "AI Mock Interview",
    description:
      "Practice realistic interviews with AI-generated questions based on your target role.",
    badge: "Core Feature",
  },
  {
    icon: Brain,
    title: "Personalized Feedback",
    description:
      "Receive detailed feedback on confidence, communication, clarity and answer quality.",
    badge: "Core Feature",
  },
  {
    icon: BarChart3,
    title: "Progress Dashboard",
    description:
      "Track interview scores, strengths and improvement across multiple practice sessions.",
    badge: "Should Have",
  },
];

export default function MVP() {
  return (
    <section className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.3em] text-blue-600 font-semibold">
            MVP Strategy
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Building the First Version
          </h2>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
            Instead of building dozens of features, HireMate focuses on solving
            one core problem: helping candidates improve interview performance
            through personalized AI-powered practice.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl border border-slate-200 shadow-lg p-8"
              >

                <div className="flex justify-between items-center mb-6">

                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center">
                    <Icon size={30} />
                  </div>

                  <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                    {feature.badge}
                  </span>

                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {feature.title}
                </h3>

                <p className="text-slate-600 leading-7">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 text-white"
        >

          <div className="flex items-center gap-4 mb-6">

            <Sparkles size={32} />

            <h3 className="text-3xl font-bold">
              Product Thinking
            </h3>

          </div>

          <p className="text-blue-100 text-lg leading-8">
            The MVP intentionally prioritizes only the highest-impact features.
            By validating the core user problem first, future iterations can be
            guided by real user feedback rather than assumptions.
          </p>

        </motion.div>

      </div>
    </section>
  );
}