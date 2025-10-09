import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Zap, MessageSquare, TrendingUp, Users } from "lucide-react";
import CountUp from "react-countup";

const achievements = [
  {
    icon: Users,
    title: "Core Team Member",
    org: "Google Developer Student Club",
    description: "Led technical workshops and mentored students in modern web development practices",
    color: "primary"
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    metric: "30% Faster",
    description: "Reduced application load time significantly through code optimization and caching strategies",
    color: "secondary"
  },
  {
    icon: MessageSquare,
    title: "Real-time Communication",
    metric: "20% Growth",
    description: "Implemented WebSocket-based chat increasing user engagement and retention",
    color: "primary"
  },
  {
    icon: TrendingUp,
    title: "Transaction Speed",
    metric: "40% Increase",
    description: "Optimized POS system performance with efficient database queries and indexing",
    color: "secondary"
  }
];

export const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Key <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Milestones that define my journey
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-6 rounded-xl hover:scale-105 transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-lg bg-${achievement.color}/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <achievement.icon className={`w-7 h-7 text-${achievement.color}`} />
                </div>

                {achievement.metric && (
                  <div className={`text-3xl font-bold text-${achievement.color} mb-2`}>
                    {achievement.metric}
                  </div>
                )}

                <h3 className="text-lg font-bold mb-2">{achievement.title}</h3>

                {achievement.org && (
                  <p className="text-sm text-secondary mb-2">{achievement.org}</p>
                )}

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>

                {/* Trophy icon for first achievement */}
                {idx === 0 && (
                  <div className="absolute top-4 right-4">
                    <Trophy className="w-6 h-6 text-yellow-500 animate-float" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Stats counter with animated numbers */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16"
          >
            {[
              { number: 3, suffix: "+", label: "Years Experience" },
              { number: 10, suffix: "+", label: "Projects Completed" },
              { number: 5, suffix: "+", label: "Technologies" },
              { number: 100, suffix: "%", label: "Client Satisfaction" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center glass-card p-6 rounded-xl">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: idx * 0.1 + 0.7 }}
                  className="text-4xl font-bold gradient-text mb-2"
                >
                  {isInView && (
                    <CountUp
                      start={0}
                      end={stat.number}
                      duration={2.5}
                      delay={idx * 0.2}
                      suffix={stat.suffix}
                    />
                  )}
                </motion.div>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
