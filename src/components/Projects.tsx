import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Airline Reservation System",
    description: "Comprehensive flight booking platform with admin dashboard for managing reservations, flights, and customer data. Built with .NET Core, Angular, and SQL Server.",
    tech: [".NET Core", "Angular", "C#", "SQL Server", "REST API"],
    features: ["Real-time seat availability", "Payment integration", "Admin analytics dashboard"],
    gradient: "from-cyan-500 to-blue-500"
  },
  {
    title: "POS System",
    description: "Point of Sale system for retail management with inventory tracking, sales reporting, and customer management. Increased transaction speed by 40%.",
    tech: ["VB.NET", "C#", "SQL Server", "Windows Forms"],
    features: ["Inventory management", "Sales analytics", "Receipt printing"],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "Real-Time Chat Application",
    description: "Enterprise chat solution with WebSocket for instant messaging, file sharing, and group conversations. Improved user engagement by 20%.",
    tech: [".NET", "WebSocket", "JavaScript", "Redis", "SignalR"],
    features: ["Real-time messaging", "File sharing", "Group chats", "Online status"],
    gradient: "from-emerald-500 to-teal-500"
  },
  {
    title: "Google Cloud Challenge Project",
    description: "Cloud-native application built during Google Developer Student Club challenge, utilizing Firebase, Cloud Functions, and GCP infrastructure.",
    tech: ["Firebase", "GCP", "Cloud Functions", "Firestore"],
    features: ["Serverless architecture", "Real-time database", "Cloud storage"],
    gradient: "from-orange-500 to-red-500"
  }
];

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Showcasing innovation through real-world solutions
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onHoverStart={() => setHoveredIndex(idx)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="group relative"
              >
                <div className="glass-card p-6 rounded-xl h-full transition-all duration-300 hover:scale-[1.02]">
                  {/* Gradient header */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient} rounded-t-xl`} />
                  
                  <h3 className="text-2xl font-bold mb-3 mt-2">{project.title}</h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="mb-4 space-y-2">
                    {project.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <span className="text-primary">✓</span>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-muted/50 border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-3 mt-6">
                    <Button 
                      size="sm" 
                      className="bg-primary/10 hover:bg-primary/20 text-primary border-primary/30"
                      variant="outline"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Demo
                    </Button>
                    <Button 
                      size="sm" 
                      className="bg-secondary/10 hover:bg-secondary/20 text-secondary border-secondary/30"
                      variant="outline"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Source
                    </Button>
                  </div>

                  {/* Hover effect */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredIndex === idx ? 1 : 0 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 pointer-events-none"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
