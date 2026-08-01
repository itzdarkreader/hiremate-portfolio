import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";

const competitors = [
  {
    name: "ChatGPT",
    strengths: ["General interview help", "Fast responses"],
    weaknesses: ["No interview scoring", "No progress tracking"],
  },
  {
    name: "Pramp",
    strengths: ["Live mock interviews", "Peer practice"],
    weaknesses: ["Depends on partner quality", "Limited AI feedback"],
  },
  {
    name: "Interviewing.io",
    strengths: ["Technical interviews", "Expert mentors"],
    weaknesses: ["Focused on software roles", "Premium pricing"],
  },
  {
    name: "HireMate",
    strengths: [
      "AI mock interviews",
      "Resume Analyzer",
      "Behavioral Feedback",
      "Progress Dashboard",
    ],
    weaknesses: ["Early-stage MVP"],
    highlight: true,
  },
];

export default function CompetitiveAnalysis() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.3em] text-blue-600 font-semibold">
            Competitive Analysis
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Understanding the Market
          </h2>

          <p className="text-slate-600 mt-6 max-w-3xl mx-auto text-lg">
            Before designing HireMate, I evaluated existing interview preparation
            platforms to identify opportunities for differentiation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">

          {competitors.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`rounded-3xl border p-8 shadow-lg ${
                item.highlight
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white border-slate-200"
              }`}
            >
              <h3 className="text-2xl font-bold mb-6">
                {item.name}
              </h3>

              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-green-500">
                  Strengths
                </h4>

                {item.strengths.map((strength, i) => (
                  <div key={i} className="flex gap-2 items-center mb-2">
                    <CheckCircle size={18} className="text-green-500" />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-red-500">
                  Limitations
                </h4>

                {item.weaknesses.map((weakness, i) => (
                  <div key={i} className="flex gap-2 items-center mb-2">
                    <XCircle size={18} className="text-red-500" />
                    <span>{weakness}</span>
                  </div>
                ))}
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}