import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import secondImage from "@/assets/second.jpg";
import CountUp from "react-countup";

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            About <span className="gradient-text">Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-80 h-80 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full blur-2xl opacity-30 animate-pulse-glow" />
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/30 glow-border-primary">
                  <img
                    src={secondImage}
                    alt="Riya Tiwari"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-bold">
                Senior .NET Full Stack Developer
              </h3>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Proficient .NET Developer with hands-on experience in building scalable web and desktop applications 
                using .NET MVC, ASP.NET, and C#. Skilled in developing full-stack POS and web solutions, 
                with a collaborative approach to delivering high-quality, client-focused software.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                My journey began with a passion for problem-solving and has evolved into a 
                career of delivering high-performance, scalable applications that make a real 
                impact. From optimizing airline reservation systems to building real-time 
                communication platforms, I thrive on challenges that push the boundaries of 
                what's possible.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="glass-card p-4 rounded-lg">
                  <p className="text-3xl font-bold text-primary">
                    {isInView && <CountUp start={0} end={2} duration={2.5} suffix="+" useEasing={true} />}
                  </p>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
                <div className="glass-card p-4 rounded-lg">
                  <p className="text-3xl font-bold text-secondary">
                    {isInView && <CountUp start={0} end={10} duration={2.5} suffix="+" useEasing={true} />}
                  </p>
                  <p className="text-sm text-muted-foreground">Projects Completed</p>
                </div>
                <div className="glass-card p-4 rounded-lg">
                  <p className="text-3xl font-bold text-primary">
                    {isInView && <CountUp start={0} end={5} duration={2.5} suffix="+" useEasing={true} />}
                  </p>
                  <p className="text-sm text-muted-foreground">Technologies</p>
                </div>
                <div className="glass-card p-4 rounded-lg">
                  <p className="text-3xl font-bold text-secondary">
                    {isInView && <CountUp start={0} end={100} duration={2.5} suffix="%" useEasing={true} />}
                  </p>
                  <p className="text-sm text-muted-foreground">Dedication</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
