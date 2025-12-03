import { Brain, Camera, Navigation, Cpu } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Overview = () => {
  const features = [
    {
      icon: Brain,
      title: "Machine Learning",
      description: "Deep neural networks enable drones to learn from data, recognize patterns, and make intelligent decisions in real-time.",
    },
    {
      icon: Camera,
      title: "Computer Vision",
      description: "Advanced image processing algorithms allow drones to interpret visual information, detect objects, and track targets autonomously.",
    },
    {
      icon: Navigation,
      title: "Autonomous Navigation",
      description: "GPS-denied navigation using SLAM (Simultaneous Localization and Mapping) enables indoor and complex environment flight.",
    },
    {
      icon: Cpu,
      title: "Edge Computing",
      description: "Onboard AI processors handle complex computations locally, reducing latency and enabling real-time decision making.",
    },
  ];

  return (
    <section id="overview" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            AI-Powered Drone Technology
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Modern drones combine cutting-edge artificial intelligence with advanced hardware to achieve unprecedented levels of autonomy and intelligence. This integration represents a significant advancement in computer science and robotics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="card-gradient border-border hover-lift group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 card-gradient border border-border rounded-xl p-8 max-w-4xl mx-auto animate-fade-in">
          <h3 className="text-2xl font-bold mb-4 text-center">Computer Science Foundation</h3>
          <p className="text-muted-foreground leading-relaxed text-center">
            The development of AI-powered drones requires expertise in multiple computer science domains: algorithms and data structures for path planning, computer vision for image processing, machine learning for pattern recognition, distributed systems for swarm coordination, and real-time systems for safety-critical operations. This multidisciplinary approach demonstrates the practical application of theoretical computer science concepts in robotics and autonomous systems.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Overview;
