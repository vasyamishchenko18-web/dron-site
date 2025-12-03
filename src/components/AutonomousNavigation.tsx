import autonomousImage from "@/assets/autonomous-nav.jpg";
import { MapPin, Radio, Shield, Zap } from "lucide-react";

const AutonomousNavigation = () => {
  const technologies = [
    {
      icon: MapPin,
      title: "SLAM Technology",
      description: "Simultaneous Localization and Mapping creates real-time 3D maps while tracking the drone's position",
    },
    {
      icon: Radio,
      title: "Sensor Fusion",
      description: "Combines data from GPS, IMU, magnetometer, and vision systems for accurate positioning",
    },
    {
      icon: Shield,
      title: "Obstacle Avoidance",
      description: "Real-time path planning using potential fields and RRT algorithms to avoid collisions",
    },
    {
      icon: Zap,
      title: "Dynamic Routing",
      description: "A* and Dijkstra's algorithms adapted for 3D space with dynamic obstacle handling",
    },
  ];

  return (
    <section id="autonomous" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Autonomous Navigation Systems
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Advanced algorithms enable drones to navigate complex environments without human intervention or GPS signals
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="order-2 lg:order-1 animate-slide-in-left">
            <div className="relative rounded-xl overflow-hidden shadow-2xl glow-effect">
              <img
                src={autonomousImage}
                alt="Autonomous Navigation System"
                className="w-full h-auto"
              />
            </div>
            <div className="mt-6 p-6 card-gradient rounded-lg border border-border">
              <h4 className="text-lg font-bold mb-2">Path Planning Algorithms</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Autonomous drones use sophisticated path planning algorithms to navigate from point A to B while avoiding obstacles. The most common approaches include:
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• <span className="text-foreground font-semibold">A* Search:</span> Optimal pathfinding with heuristic estimation</li>
                <li>• <span className="text-foreground font-semibold">RRT (Rapidly-exploring Random Trees):</span> Efficient in high-dimensional spaces</li>
                <li>• <span className="text-foreground font-semibold">Potential Fields:</span> Real-time reactive obstacle avoidance</li>
                <li>• <span className="text-foreground font-semibold">Model Predictive Control:</span> Optimizes trajectory over time horizon</li>
              </ul>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-6 animate-slide-in-right">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 rounded-lg bg-card border border-border hover-lift"
              >
                <div className="p-3 bg-accent/10 rounded-lg">
                  <tech.icon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{tech.title}</h3>
                  <p className="text-muted-foreground">{tech.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="card-gradient border border-border rounded-xl p-8 animate-fade-in">
            <h3 className="text-2xl font-bold mb-4">Computer Science Concepts</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                <span className="text-foreground font-semibold">Graph Theory:</span> Navigation paths are represented as weighted graphs where nodes are waypoints and edges are possible flight paths. Algorithms like Dijkstra's and A* find optimal routes through these graphs.
              </p>
              <p>
                <span className="text-foreground font-semibold">Kalman Filtering:</span> A recursive algorithm that estimates the drone's state (position, velocity, acceleration) by fusing noisy sensor measurements over time, providing optimal estimates in the presence of uncertainty.
              </p>
              <p>
                <span className="text-foreground font-semibold">State Machines:</span> Flight controllers use finite state machines to manage different flight modes (takeoff, cruise, landing, emergency) and transitions between them based on sensor inputs and mission requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutonomousNavigation;
