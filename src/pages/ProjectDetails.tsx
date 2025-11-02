import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ExternalLink, 
  Github, 
  Calendar, 
  Code, 
  Users, 
  Zap,
  Send,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { submitProjectQuery } from "@/lib/projectQueryService";
import { trackProjectQuery, trackProjectView } from "@/lib/firebase";

const projects = [
  {
    id: "airline-reservation-system",
    title: "Airline Reservation System",
    description: "Built an airline reservation system for booking and managing flights, with an admin panel for efficient data management. Improved booking process and streamlined admin operations.",
    detailedDescription: "A comprehensive airline reservation system that revolutionized the booking experience for both customers and administrators. This full-stack application provides real-time flight availability, seat selection, payment processing, and comprehensive admin controls for managing flights, passengers, and bookings.",
    tech: [".NET", "Angular", "C#", "HTML/CSS", "SQL Server"],
    features: [
      "Real-time flight booking and seat selection",
      "Comprehensive admin panel for flight management",
      "Secure payment processing integration",
      "Customer profile and booking history",
      "Email notifications and confirmations",
      "Responsive design for all devices",
      "Real-time seat availability updates",
      "Multi-language support"
    ],
    challenges: [
      "Handling concurrent bookings for same seats",
      "Real-time synchronization across multiple users",
      "Optimizing database queries for large datasets",
      "Implementing secure payment gateway integration"
    ],
    solutions: [
      "Implemented optimistic locking for seat reservations",
      "Used SignalR for real-time updates",
      "Created indexed database queries and caching",
      "Integrated with multiple payment providers for reliability"
    ],
    duration: "8 months",
    teamSize: "5 members",
    role: "Full-Stack Developer",
    gradient: "from-cyan-500 to-blue-500",
    image: "/api/placeholder/600/400"
  },
  {
    id: "pos-system",
    title: "Point of Sale (POS) System",
    description: "Developed a Point of Sale system that serves as a comprehensive solution for managing sales, inventory, and customer data, integrating modules for payment processing, transaction tracking, and inventory control.",
    detailedDescription: "A robust Point of Sale system designed for retail businesses to streamline operations, manage inventory, process transactions, and generate comprehensive reports. The system supports multiple payment methods, barcode scanning, customer management, and real-time inventory tracking.",
    tech: [".NET", "C#", "VB.NET", "HTML/CSS", "JavaScript"],
    features: [
      "Multi-payment method support (Cash, Card, Digital)",
      "Barcode scanning for product identification",
      "Real-time inventory management",
      "Customer loyalty program integration",
      "Comprehensive sales reporting",
      "Receipt printing and email options",
      "Multi-store support",
      "Employee management and permissions"
    ],
    challenges: [
      "Handling offline transactions during network issues",
      "Managing inventory across multiple locations",
      "Ensuring data consistency during high transaction volumes",
      "Integrating with various payment gateways"
    ],
    solutions: [
      "Implemented local storage with sync capabilities",
      "Created centralized inventory management system",
      "Used transaction queuing and batch processing",
      "Built modular payment gateway integration"
    ],
    duration: "6 months",
    teamSize: "3 members",
    role: "Full-Stack Developer",
    gradient: "from-purple-500 to-pink-500",
    image: "/api/placeholder/600/400"
  },
  {
    id: "real-time-chat-application",
    title: "Real-Time Chat Application",
    description: "Developed a real-time chat application with instant messaging capabilities using WebSocket, ensuring a smooth and responsive user experience.",
    detailedDescription: "A modern real-time chat application built for enterprise communication with features like instant messaging, file sharing, group chats, and presence indicators. The application ensures low latency communication with robust message delivery guarantees.",
    tech: [".NET", "WebSocket", "HTML/CSS", "JavaScript"],
    features: [
      "Instant messaging with real-time delivery",
      "File and image sharing capabilities",
      "Group chat rooms with admin controls",
      "Online/offline presence indicators",
      "Message history and search",
      "Push notifications",
      "Emoji reactions and message threading",
      "End-to-end encryption for sensitive conversations"
    ],
    challenges: [
      "Maintaining connection stability across networks",
      "Scaling to support thousands of concurrent users",
      "Ensuring message delivery reliability",
      "Handling large file uploads efficiently"
    ],
    solutions: [
      "Implemented connection pooling and reconnection logic",
      "Used Redis for message queuing and scaling",
      "Added message acknowledgment system",
      "Implemented chunked file upload with progress tracking"
    ],
    duration: "4 months",
    teamSize: "2 members",
    role: "Full-Stack Developer",
    gradient: "from-emerald-500 to-teal-500",
    image: "/api/placeholder/600/400"
  },
  {
    id: "google-cloud-challenge",
    title: "Google Cloud Challenge Project",
    description: "Participated in Google's 30-day Cloud Challenge, building and deploying scalable applications on Google Cloud, learning advanced cloud functionalities like storage, compute, and data handling.",
    detailedDescription: "A cloud-native application developed during Google's Developer Student Club challenge, showcasing modern cloud architecture patterns, serverless computing, and scalable data processing. The project demonstrates proficiency in Google Cloud Platform services and best practices.",
    tech: ["Google Cloud Platform", "Firebase", "Cloud Functions", "Firestore"],
    features: [
      "Serverless architecture with Cloud Functions",
      "Real-time data synchronization with Firestore",
      "Cloud Storage for file management",
      "Authentication and authorization",
      "Scalable data processing pipelines",
      "Monitoring and logging with Cloud Operations",
      "Cost optimization strategies",
      "Auto-scaling based on demand"
    ],
    challenges: [
      "Learning cloud-native architecture patterns",
      "Optimizing costs while maintaining performance",
      "Implementing proper security measures",
      "Managing state in serverless environment"
    ],
    solutions: [
      "Completed comprehensive GCP training modules",
      "Implemented cost monitoring and alerts",
      "Used IAM roles and security best practices",
      "Leveraged Cloud Firestore for state management"
    ],
    duration: "1 month",
    teamSize: "1 member",
    role: "Solo Developer",
    gradient: "from-orange-500 to-red-500",
    image: "/api/placeholder/600/400"
  }
];

export const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [project, setProject] = useState<any>(null);
  const [showQueryModal, setShowQueryModal] = useState(false);
  const [queryData, setQueryData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    const foundProject = projects.find(p => p.id === id);
    if (foundProject) {
      setProject(foundProject);
      // Track project view
      trackProjectView(id || '', foundProject.title);
    } else {
      navigate('/');
    }
  }, [id, navigate]);

  const handleQuerySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitProjectQuery({
        ...queryData,
        projectId: id,
        projectTitle: project?.title
      });
      
      // Track project query with analytics
      trackProjectQuery(id || '', project?.title || '', queryData.email);
      
      toast({
        title: "Query sent!",
        description: "Thank you for your interest. I'll get back to you soon!",
      });
      
      setQueryData({ name: "", email: "", message: "" });
      setShowQueryModal(false);
    } catch (error: any) {
      console.error('Project query submission failed:', error);
      const errorMessage = error?.message || 'Failed to send query. Please try again.';
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading project details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-50 glass-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </Button>
            
            <Button
              onClick={() => setShowQueryModal(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Send className="w-4 h-4 mr-2" />
              Ask About This Project
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Project Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                {project.title}
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                {project.description}
              </p>
              
              <div className="flex items-center justify-center gap-6 mb-8">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-5 h-5" />
                  <span>{project.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="w-5 h-5" />
                  <span>{project.teamSize}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Code className="w-5 h-5" />
                  <span>{project.role}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Project Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <div className="relative w-full h-96 rounded-xl overflow-hidden glass-card">
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`} />
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="text-6xl">🚀</div>
              </div>
            </div>
          </motion.div>

          {/* Project Details */}
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="space-y-8"
            >
              {/* Detailed Description */}
              <div className="glass-card p-6 rounded-xl">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Project Overview</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.detailedDescription}
                </p>
              </div>

              {/* Features */}
              <div className="glass-card p-6 rounded-xl">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Key Features</h3>
                <ul className="space-y-3">
                  {project.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Zap className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges */}
              <div className="glass-card p-6 rounded-xl">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Challenges Faced</h3>
                <ul className="space-y-3">
                  {project.challenges.map((challenge: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-destructive mt-1">⚠️</span>
                      <span className="text-muted-foreground">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="space-y-8"
            >
              {/* Technologies */}
              <div className="glass-card p-6 rounded-xl">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Technologies Used</h3>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((tech: string, idx: number) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Solutions */}
              <div className="glass-card p-6 rounded-xl">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Solutions Implemented</h3>
                <ul className="space-y-3">
                  {project.solutions.map((solution: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-primary mt-1">✅</span>
                      <span className="text-muted-foreground">{solution}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="glass-card p-6 rounded-xl">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Project Actions</h3>
                <div className="space-y-4">
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    onClick={() => setShowQueryModal(true)}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Ask Questions About This Project
                  </Button>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary/10"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Demo
                    </Button>
                    <Button
                      variant="outline"
                      className="border-secondary text-secondary hover:bg-secondary/10"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Source Code
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Query Modal */}
      <Dialog open={showQueryModal} onOpenChange={setShowQueryModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Ask About {project?.title}</DialogTitle>
            <DialogDescription>
              Have questions about this project? Send me a message and I'll get back to you!
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleQuerySubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <Input
                value={queryData.name}
                onChange={(e) => setQueryData({ ...queryData, name: e.target.value })}
                placeholder="Your name"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input
                type="email"
                value={queryData.email}
                onChange={(e) => setQueryData({ ...queryData, email: e.target.value })}
                placeholder="your.email@example.com"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <Textarea
                value={queryData.message}
                onChange={(e) => setQueryData({ ...queryData, message: e.target.value })}
                placeholder="Ask about the project, technologies used, challenges faced, or anything else..."
                rows={4}
                required
              />
            </div>
            
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowQueryModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isSubmitting ? "Sending..." : "Send Query"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProjectDetails;
