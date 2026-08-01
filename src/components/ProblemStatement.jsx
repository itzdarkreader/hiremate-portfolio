import { motion } from "framer-motion";
import { AlertTriangle, Search, Brain, ArrowRight } from "lucide-react";

export default function ProblemStatement() {
  return (
    <section id="hiremate" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.3em] text-blue-600 font-semibold mb-4">
            Product Discovery
          </p>

          <h2 className="text-5xl font-bold text-slate-900">
            The Problem We Set Out to Solve
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-600 leading-8">
            Interview preparation today is fragmented. Candidates practice with
            generic questions, receive inconsistent feedback and rarely know
            whether they are actually improving before facing a real interview.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* LEFT CARD */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-gradient-to-br from-red-50 to-white border border-red-100 p-10"
          >

            <div className="w-16 h-16 rounded-2xl bg-red-500 text-white flex items-center justify-center mb-8">
              <AlertTriangle size={30} />
            </div>

            <h3 className="text-3xl font-bold mb-6">
              Existing Challenges
            </h3>

            <ul className="space-y-5 text-slate-600 leading-7">

              <li>❌ Generic interview questions.</li>

              <li>❌ Limited personalized feedback.</li>

              <li>❌ Expensive expert mock interviews.</li>

              <li>❌ No benchmarking against peers.</li>

              <li>❌ Candidates lack confidence before interviews.</li>

            </ul>

          </motion.div>

          {/* RIGHT CARD */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-slate-900 text-white p-10 relative overflow-hidden"
          >

            <div className="absolute right-0 top-0 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl"/>

            <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center mb-8">
              <Brain size={30}/>
            </div>

            <h3 className="text-3xl font-bold mb-6">
              Product Opportunity
            </h3>

            <p className="text-slate-300 leading-8 mb-8">
              Build an AI-powered interview preparation platform that gives
              candidates personalized practice, instant feedback, behavioral
              insights and measurable progress across every interview session.
            </p>

            <div className="space-y-5">

              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <span>AI Mock Interviews</span>
                <ArrowRight size={18}/>
              </div>

              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <span>Resume Analysis</span>
                <ArrowRight size={18}/>
              </div>

              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <span>Behavioral Feedback</span>
                <ArrowRight size={18}/>
              </div>

              <div className="flex items-center justify-between">
                <span>Progress Tracking</span>
                <ArrowRight size={18}/>
              </div>

            </div>

          </motion.div>

        </div>

        {/* Bottom Insight */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20 rounded-3xl bg-blue-600 text-white p-10"
        >

          <div className="flex items-center gap-4 mb-6">

            <Search size={30}/>

            <h3 className="text-3xl font-bold">
              Product Insight
            </h3>

          </div>

          <p className="text-blue-100 text-lg leading-8">
            The opportunity wasn't to create another interview platform.
            It was to create a feedback loop that helps candidates improve
            after every mock interview through AI-driven coaching and
            measurable progress.
          </p>

        </motion.div>

      </div>
    </section>
  );
}