import { motion } from "framer-motion";
import { Search, Users, Lightbulb, Target } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Problem Discovery",
    description:
      "Job seekers struggle with interview preparation because existing platforms provide generic questions without personalized feedback.",
  },
  {
    icon: Users,
    title: "User Research",
    description:
      "Researched students and early professionals to identify pain points around confidence, resume quality, and interview anxiety.",
  },
  {
    icon: Lightbulb,
    title: "Solution",
    description:
      "Designed HireMate—an AI-powered interview preparation platform offering resume analysis, role-based mock interviews, and actionable feedback.",
  },
  {
    icon: Target,
    title: "Product Goal",
    description:
      "Help candidates practice smarter, improve interview performance, and increase confidence through personalized AI guidance.",
  },
];

export default function CaseStudy() {
  return (
    <section className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-blue-600 font-semibold uppercase tracking-widest">
            Featured Product
          </p>

          <h2 className="text-5xl font-bold mt-4">
            HireMate Case Study
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-slate-600 text-lg">
            A product built from identifying a real user problem,
            validating assumptions and designing an MVP focused on
            helping candidates perform better in interviews.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl border border-slate-200 p-8 shadow-lg"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white mb-6">
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {step.title}
                </h3>

                <p className="text-slate-600 leading-8">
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