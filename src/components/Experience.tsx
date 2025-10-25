import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react";
import CountUp from "react-countup";

const experiences = [
  {
    role: "Founder & CFO",
    company: "Tiffin Wale",
    website: "https://tiffin-wale.com/",
    period: "05/2025 - Present",
    location: "Indore & Bhopal, Madhya Pradesh",
    description: "Founded and scaled an innovative food-tech startup revolutionizing meal subscription services for college students, bachelors, and working professionals. Built a comprehensive multi-platform ecosystem with React Native apps, NestJS backend, and MongoDB database supporting 150+ API endpoints.",
    achievements: [
      "Serving 1700+ thalis daily to bachelors across 34 active tiffin centers",
      "Managing 800+ monthly active users with enterprise-grade subscription management system",
      "Leading tech team in developing React Native mobile apps with 100% API integration",
      "Managing company treasury, finances, investments, and strategic deals as CFO",
      "Built robust platform with JWT authentication, real-time tracking, and Razorpay integration",
      "Expanding operations from Indore & Bhopal to Ahmedabad, Gujarat"
    ],
    metrics: {
      dailyServing: "1700+",
      centers: "34",
      activeUsers: "800+",
      cities: "2+"
    }
  },
  {
    role: "Co-Founder & CEO",
    company: "Trendify Mart",
    website: "https://trendify-mart.store/",
    period: "03/2025 - Present",
    description: "Co-founded and leading a premium branded clothing e-commerce platform specializing in multi-traditional, super high-quality women's clothing. Built scalable e-commerce infrastructure with strategic Google AdSense integration for optimal revenue generation.",
    achievements: [
      "Served 1000+ satisfied customers with faster delivery and premium quality",
      "Generated ₹2 lakh+ monthly revenue through strategic marketing",
      "Implemented Google AdSense with 30% conversion rate optimization",
      "Curated premium collection of traditional and contemporary women's wear",
      "Maintained 98% customer satisfaction with high-quality textures and fabrics",
      "Built brand reputation for super high-quality women's clothing"
    ],
    metrics: {
      customers: "1000+",
      monthlyRevenue: "₹2L+",
      satisfaction: "98%"
    }
  },
  {
    role: "Senior .NET Full Stack Developer",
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
    role: "Intern Full-Stack Developer",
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
          <p className="text-center text-muted-foreground mb-4 max-w-2xl mx-auto">
            My journey through innovation and excellence
          </p>
          <div className="text-center mb-12">
            <div className="text-3xl font-bold gradient-text">
              {isInView && (
                <CountUp
                  start={0}
                  end={experiences.length}
                  duration={2.5}
                  suffix=" Companies"
                  useEasing={true}
                />
              )}
            </div>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary opacity-30" />

            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="relative mb-12 md:mb-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-primary glow-border-primary z-10" />

                <div className="ml-16">
                  <div className="glass-card p-6 rounded-xl hover:scale-[1.02] transition-transform duration-300">
                    <div className="flex items-center gap-2 mb-2 text-primary">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">{exp.period}</span>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                    
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <div className="flex items-center gap-2 text-secondary">
                        <Briefcase className="w-4 h-4" />
                        <span className="font-medium">{exp.company}</span>
                      </div>
                      {exp.website && (
                        <a 
                          href={exp.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-primary hover:text-secondary transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span className="text-xs font-medium">Visit</span>
                        </a>
                      )}
                    </div>
                    
                    {exp.location && (
                      <div className="flex items-center gap-2 mb-3 text-muted-foreground text-sm">
                        <MapPin className="w-3 h-3" />
                        <span>{exp.location}</span>
                      </div>
                    )}
                    
                    <p className="text-muted-foreground mb-4">{exp.description}</p>
                    
                    {exp.metrics && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 p-3 rounded-lg bg-background/50 border border-border/30">
                        {Object.entries(exp.metrics).map(([key, value], i) => (
                          <div key={i} className="text-center">
                            <div className="text-lg font-bold gradient-text">{value}</div>
                            <div className="text-xs text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                          </div>
                        ))}
                      </div>
                    )}
                    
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
