import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-white overflow-hidden pt-24">

      {/* Background Blur */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-[120px] opacity-60" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full blur-[120px] opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >

          {/* Badge */}

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8">
            <Sparkles size={15} className="text-blue-600" />
            <span className="text-sm font-semibold text-blue-700">
              Product Management Portfolio • HireMate Case Study
            </span>
          </div>

          {/* Heading */}

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight text-slate-900">

            Turning user insights into products 
            <br />

            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            that people actually need.
            </span>

          </h1>

          {/* Description */}

          <p className="mt-8 text-lg leading-8 text-slate-600 max-w-xl">

            Hi, I'm <strong>Aishwarya Srivastava</strong>.

            <br /><br />
            A Research Analyst transitioning into Product Management, passionate about transforming user insights into products that solve real problems.
            My experience conducting market research across healthcare, financial services and technology has shaped how I approach product decisions with curiosity, structured thinking and a strong focus on user needs.
          </p>

          {/* Buttons */}

          <div className="flex flex-wrap gap-4 mt-10">

            <a
               href="#hiremate"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl text-white font-semibold flex items-center gap-2 transition"
>
               Explore HireMate Case Study
              <ArrowRight size={18} />
</a>

            <button className="px-8 py-4 border border-slate-300 rounded-2xl hover:bg-slate-50 font-semibold flex items-center gap-2 transition">

              <Download size={18} />

              Download Resume

            </button>

          </div>

        </motion.div>

        {/* Right Side */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >

          <div className="rounded-3xl bg-white border border-slate-200 shadow-2xl p-8">

            <div className="flex justify-between items-center mb-8">

              <div>

                <h3 className="font-bold text-xl">
                  HireMate
                </h3>

                <p className="text-slate-500 text-sm">
                  Interview prepation with the help of AI 
                </p>

              </div>

              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                MVP
              </span>

            </div>

            {/* Fake Dashboard */}

            <div className="space-y-6">

              {[
                ["Problem Discovery", "Completed"],
                ["User Research", "Completed"],
                ["Feature Prioritization", "Completed"],
                ["MVP Design", "Completed"],
                ["Product Strategy", "Completed"]
              ].map((item) => (

                <div key={item[0]}>

                  <div className="flex justify-between mb-2">

                    <span className="font-medium text-slate-700">
                      {item[0]}
                    </span>

                    <span className="text-blue-600 text-sm">
                      {item[1]}
                    </span>

                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-100">

                    <div className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 w-4/5"></div>

                  </div>

                </div>

              ))}

            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">

              <div className="bg-slate-50 rounded-2xl p-5">

                <h4 className="text-sm text-slate-500">
                  Target Users
                </h4>

                <p className="text-2xl font-bold mt-2">
                  Students & Early Professionals
                </p>

              </div>

              <div className="bg-slate-50 rounded-2xl p-5">

                <h4 className="text-sm text-slate-500">
                  Core Outcome
                </h4>

                <p className="text-2xl font-bold mt-2">
                  Better Interviews
                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}