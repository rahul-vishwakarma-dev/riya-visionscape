import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: ".NET Full Stack Developer",
    company: "Technometrics Solution Pvt. Ltd.",
    period: "07/2023 - Present",
    description: "Gained practical experience in .NET and C# development under senior guidance. Contributed to the Airline Reservation System project, enhancing booking and admin functionalities.",
    achievements: [
      "Assisted in building user-friendly interface using .NET, Angular, and Bootstrap",
      "Supported database management tasks, including schema design and data migration",
      "Contributed to Airline Reservation System project enhancements"
    ]
  },
  {
    role: "Full-Stack Developer",
    company: "Corecard Software India Pvt. Ltd.",
    period: "07/2022 - 04/2023",
    description: "Developed software solutions using the .NET framework in collaboration with senior developers. Built POS modules for sales, inventory, and payment processing.",
    achievements: [
      "Wrote scalable code in C# for web and desktop applications",
      "Built POS modules for sales, inventory, and payment processing",
      "Integrated third-party APIs for enhanced functionality in the POS system",
      "Encouraged a collaborative team culture and shared technical knowledge"
    ]
  }
];

export const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            My journey through innovation and excellence
          </p>

          <div className="max-w-4xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary opacity-30" />

            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className={`relative mb-12 md:mb-16 ${
                  idx % 2 === 0 ? "md:pr-1/2 md:text-right" : "md:pl-1/2 md:ml-auto"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary glow-border-primary z-10" />

                <div className="ml-16 md:ml-0">
                  <div className="glass-card p-6 rounded-xl hover:scale-[1.02] transition-transform duration-300">
                    <div className="flex items-center gap-2 mb-2 text-primary">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">{exp.period}</span>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                    
                    <div className="flex items-center gap-2 mb-4 text-secondary">
                      <Briefcase className="w-4 h-4" />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{exp.description}</p>
                    
                    <div className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-primary mt-1">▸</span>
                          <span className="text-sm text-muted-foreground">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
