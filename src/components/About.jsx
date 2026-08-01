import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Target,
  ArrowRight,
} from "lucide-react";

const cards = [
  {
    icon: Briefcase,
    title: "Market Research",
    value: "1500+",
    subtitle: "Expert interviews across Healthcare, Finance & Technology",
  },
  {
    icon: GraduationCap,
    title: "Education",
    value: "IIT Roorkee",
    subtitle: "Product Management with Applied AI",
  },
  {
    icon: Target,
    title: "Current Goal",
    value: "APM Roles",
    subtitle: "Building AI-first products with user-centric thinking",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-28 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-6">
            ABOUT ME
          </span>

          <h2 className="text-5xl font-bold leading-tight text-slate-900 mb-8">
            From Market Research
            <br />
            to
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}
              Product Management.
            </span>
          </h2>

          <p className="text-lg leading-8 text-slate-600 mb-8">
            I started my career understanding people before building products.
            Working as a Research Analyst exposed me to real customer pain
            points across healthcare, finance and technology industries.
          </p>

          <p className="text-lg leading-8 text-slate-600 mb-10">
            Today, I'm combining those research skills with Product Management
            at IIT Roorkee to build products that are driven by user needs,
            validated through research and measured through impact.
          </p>

          <button className="flex items-center gap-2 bg-slate-900 text-white px-7 py-4 rounded-2xl hover:bg-slate-800 transition-all">
            My Product Journey
            <ArrowRight size={18} />
          </button>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white border border-slate-200 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white">
                    <Icon size={28} />
                  </div>

                  <div>
                    <p className="text-slate-500 text-sm">{card.title}</p>

                    <h3 className="text-3xl font-bold text-slate-900">
                      {card.value}
                    </h3>

                    <p className="text-slate-500 mt-2">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}