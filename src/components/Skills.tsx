import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import CountUp from "react-countup";
import { Link2, Plug } from "lucide-react";

// Import SVG icons
import csharpIcon from "@/assets/svg/csharp.svg";
import pythonIcon from "@/assets/svg/python.svg";
import javascriptIcon from "@/assets/svg/javascript.svg";
import html5Icon from "@/assets/svg/html5.svg";
import css3Icon from "@/assets/svg/css3.svg";
import angularIcon from "@/assets/svg/angular.svg";
import jqueryIcon from "@/assets/svg/jquery.svg";
import bootstrapIcon from "@/assets/svg/bootstrap.svg";
import tailwindcssIcon from "@/assets/svg/tailwindcss.svg";
import dotnetIcon from "@/assets/svg/dotnet.svg";
import aspnetIcon from "@/assets/svg/aspnet.svg";
import sqlserverIcon from "@/assets/svg/mssqlserver.svg";
import mysqlIcon from "@/assets/svg/mysql.svg";
import sqliteIcon from "@/assets/svg/sqlite.svg";
import mongodbIcon from "@/assets/svg/mongodb.svg";
import redisIcon from "@/assets/svg/redis.svg";
import gitIcon from "@/assets/svg/git.svg";
import visualstudioIcon from "@/assets/svg/visualstudio.svg";
import azureIcon from "@/assets/svg/azure.svg";
import dockerIcon from "@/assets/svg/docker.svg";
import jiraIcon from "@/assets/svg/jira.svg";
import jsonIcon from "@/assets/svg/json.svg";
import websocketIcon from "@/assets/svg/websocket.svg";
import restapiIcon from "@/assets/svg/restapi.svg";
import reactIcon from "@/assets/svg/react.svg";

// Icon mapping for tech stack
const IconComponent = ({ iconPath, isLucide, emoji, className }: { iconPath?: string; isLucide?: string; emoji?: string; className?: string }) => {
  if (isLucide === "plug") {
    return <Plug className={className} />;
  }
  if (isLucide === "link") {
    return <Link2 className={className} />;
  }
  if (emoji) {
    return <span className="text-4xl">{emoji}</span>;
  }
  if (iconPath) {
    return <img src={iconPath} alt="icon" className={className} />;
  }
  return null;
};

// Tech stack with proper visual representation
const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C#", iconPath: csharpIcon },
      { name: "VB.NET", iconPath: dotnetIcon },
      { name: "Python", iconPath: pythonIcon },
      { name: "JavaScript", iconPath: javascriptIcon },
    ]
  },
  {
    title: "Web Development",
    skills: [
      { name: "HTML", iconPath: html5Icon },
      { name: "CSS", iconPath: css3Icon },
      { name: "JavaScript", iconPath: javascriptIcon },
      { name: "React", iconPath: reactIcon },
      { name: "Angular", iconPath: angularIcon },
      { name: "jQuery", iconPath: jqueryIcon },
      { name: "Bootstrap", iconPath: bootstrapIcon },
      { name: "TailwindCSS", iconPath: tailwindcssIcon },
    ]
  },
  {
    title: "Frameworks",
    skills: [
      { name: ".NET MVC", iconPath: dotnetIcon },
      { name: "ASP.NET", iconPath: aspnetIcon },
      { name: "ASP.NET Core", iconPath: dotnetIcon },
    ]
  },
  {
    title: "Databases",
    skills: [
      { name: "SQL Server", iconPath: sqlserverIcon },
      { name: "MySQL", iconPath: mysqlIcon },
      { name: "SQLite", iconPath: sqliteIcon },
      { name: "MongoDB", iconPath: mongodbIcon },
      { name: "RedisDB", iconPath: redisIcon },
    ]
  },
  {
    title: "Development Tools",
    skills: [
      { name: "Git", iconPath: gitIcon },
      { name: "Visual Studio", iconPath: visualstudioIcon },
      { name: "Azure", iconPath: azureIcon },
      { name: "Docker", iconPath: dockerIcon },
      { name: "Jira", iconPath: jiraIcon },
    ]
  },
  {
    title: "APIs & Integrations",
    skills: [
      { name: "RESTful APIs", iconPath: restapiIcon },
      { name: "JSON", iconPath: jsonIcon },
      { name: "SOAP", emoji: "🧼" },
      { name: "WebSocket", iconPath: websocketIcon },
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-6 rounded-xl hover:scale-105 transition-transform duration-300"
              >
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold gradient-text mb-2">
                    {category.title}
                  </h3>
                  <div className="text-2xl font-bold text-primary">
                    {isInView && (
                      <CountUp
                        start={0}
                        end={category.skills.length}
                        duration={1.5}
                        delay={idx * 0.1}
                        suffix=" Skills"
                      />
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center gap-2 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 border border-border hover:border-primary/50 transition-all group"
                    >
                      <div className="group-hover:scale-125 transition-transform">
                        <IconComponent 
                          iconPath={'iconPath' in skill ? skill.iconPath as string : undefined} 
                          isLucide={'isLucide' in skill ? skill.isLucide as string : undefined}
                          emoji={'emoji' in skill ? skill.emoji as string : undefined}
                          className="w-8 h-8" 
                        />
                      </div>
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
