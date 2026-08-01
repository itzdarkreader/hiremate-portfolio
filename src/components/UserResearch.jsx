import { motion } from "framer-motion";
import { Users, GraduationCap, Briefcase, Repeat } from "lucide-react";

const personas = [
  {
    icon: GraduationCap,
    title: "New Graduates",
    pain: "Don't know what interviewers expect.",
    need: "Structured practice & confidence.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Briefcase,
    title: "Working Professionals",
    pain: "Preparing while balancing work.",
    need: "Fast personalized mock interviews.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Repeat,
    title: "Career Switchers",
    pain: "Need role-specific interview preparation.",
    need: "Domain-based AI coaching.",
    color: "from-orange-500 to-red-500",
  },
];

export default function UserResearch() {
  return (
    <section className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{opacity:0,y:30}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.3em] text-blue-600 font-semibold">
            User Research
          </p>

          <h2 className="text-5xl font-bold mt-5">
            Who Are We Building For?
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-600 leading-8">
            Research identified three primary user segments with different
            motivations but one common goal — performing better in interviews.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">

          {personas.map((user,index)=>{

            const Icon=user.icon;

            return(

              <motion.div
              key={index}
              initial={{opacity:0,y:30}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true}}
              transition={{delay:index*0.15}}
              whileHover={{y:-8}}
              className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden"
              >

                <div className={`h-2 bg-gradient-to-r ${user.color}`}></div>

                <div className="p-8">

                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${user.color} text-white flex items-center justify-center mb-8`}>
                    <Icon size={30}/>
                  </div>

                  <h3 className="text-2xl font-bold mb-6">
                    {user.title}
                  </h3>

                  <div className="mb-6">

                    <p className="text-red-500 font-semibold mb-2">
                      Pain Point
                    </p>

                    <p className="text-slate-600">
                      {user.pain}
                    </p>

                  </div>

                  <div>

                    <p className="text-green-600 font-semibold mb-2">
                      Primary Need
                    </p>

                    <p className="text-slate-600">
                      {user.need}
                    </p>

                  </div>

                </div>

              </motion.div>

            )

          })}

        </div>

        <motion.div
        initial={{opacity:0,y:30}}
        whileInView={{opacity:1,y:0}}
        viewport={{once:true}}
        className="mt-20 bg-slate-900 rounded-3xl p-10 text-white"
        >

          <div className="flex items-center gap-4 mb-6">

            <Users size={32}/>

            <h3 className="text-3xl font-bold">
              Research Insight
            </h3>

          </div>

          <p className="text-slate-300 text-lg leading-8">
            Although user groups differed in experience, they consistently
            wanted personalized feedback, realistic interview simulations,
            measurable improvement, and role-specific preparation.
          </p>

        </motion.div>

      </div>
    </section>
  );
}