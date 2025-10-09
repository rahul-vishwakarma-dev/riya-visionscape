import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, Cloud, Wrench } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Frontend",
    color: "primary",
    skills: ["Angular", "HTML5", "CSS3", "JavaScript", "TypeScript", "jQuery", "Bootstrap", "TailwindCSS"]
  },
  {
    icon: Database,
    title: "Backend",
    color: "secondary",
    skills: [".NET Core", "ASP.NET MVC", "C#", "VB.NET", "REST APIs", "WebSocket"]
  },
  {
    icon: Database,
    title: "Database",
    color: "primary",
    skills: ["SQL Server", "MySQL", "MongoDB", "RedisDB"]
  },
  {
    icon: Wrench,
    title: "Tools & Cloud",
    color: "secondary",
    skills: ["Visual Studio", "Git", "Docker", "Azure", "Firebase", "Jira", "GCP"]
  }
];

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-6 rounded-xl hover:scale-105 transition-transform duration-300"
              >
                <div className={`w-14 h-14 rounded-lg bg-${category.color}/10 flex items-center justify-center mb-4`}>
                  <category.icon className={`w-7 h-7 text-${category.color}`} />
                </div>
                
                <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-sm rounded-full bg-muted/50 border border-border hover:border-primary/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Skill Progress Bars */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 max-w-4xl mx-auto space-y-4"
          >
            {[
              { name: ".NET & C#", level: 95 },
              { name: "Angular", level: 90 },
              { name: "SQL Server", level: 85 },
              { name: "Cloud Technologies", level: 75 }
            ].map((skill, idx) => (
              <div key={skill.name} className="glass-card p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-primary">{skill.level}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: idx * 0.2 + 0.7 }}
                    className="h-full bg-gradient-to-r from-primary to-secondary"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
