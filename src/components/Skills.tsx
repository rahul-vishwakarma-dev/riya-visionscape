import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

// Tech stack with proper visual representation
const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "Angular", icon: "⚡", color: "text-red-500" },
      { name: "HTML5", icon: "🌐", color: "text-orange-500" },
      { name: "CSS3", icon: "🎨", color: "text-blue-500" },
      { name: "JavaScript", icon: "⚡", color: "text-yellow-500" },
      { name: "TypeScript", icon: "📘", color: "text-blue-600" },
      { name: "jQuery", icon: "💫", color: "text-cyan-500" },
      { name: "Bootstrap", icon: "🅱️", color: "text-purple-600" },
      { name: "TailwindCSS", icon: "🎯", color: "text-cyan-400" },
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: ".NET Core", icon: "🔷", color: "text-purple-600" },
      { name: "ASP.NET MVC", icon: "🌐", color: "text-blue-600" },
      { name: "C#", icon: "©️", color: "text-green-600" },
      { name: "VB.NET", icon: "📝", color: "text-blue-500" },
      { name: "REST APIs", icon: "🔌", color: "text-green-500" },
      { name: "WebSocket", icon: "🔗", color: "text-yellow-600" },
    ]
  },
  {
    title: "Database",
    skills: [
      { name: "SQL Server", icon: "🗄️", color: "text-red-600" },
      { name: "MySQL", icon: "🐬", color: "text-blue-500" },
      { name: "MongoDB", icon: "🍃", color: "text-green-600" },
      { name: "RedisDB", icon: "⚡", color: "text-red-500" },
    ]
  },
  {
    title: "Tools & Cloud",
    skills: [
      { name: "Visual Studio", icon: "💻", color: "text-purple-600" },
      { name: "Git", icon: "📦", color: "text-orange-500" },
      { name: "Docker", icon: "🐳", color: "text-blue-500" },
      { name: "Azure", icon: "☁️", color: "text-blue-600" },
      { name: "Firebase", icon: "🔥", color: "text-yellow-500" },
      { name: "Jira", icon: "📊", color: "text-blue-600" },
      { name: "GCP", icon: "☁️", color: "text-green-500" },
    ]
  }
];

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-20 relative">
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
                <h3 className="text-xl font-bold mb-6 text-center gradient-text">
                  {category.title}
                </h3>
                
                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center gap-2 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 border border-border hover:border-primary/50 transition-all group"
                    >
                      <span className={`text-3xl ${skill.color} group-hover:scale-125 transition-transform`}>
                        {skill.icon}
                      </span>
                      <span className="text-xs font-medium text-center leading-tight">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
