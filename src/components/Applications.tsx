import { Package, Camera, Sprout, AlertTriangle, Building, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Applications = () => {
  const applications = [
    {
      icon: Package,
      title: "Delivery & Logistics",
      description: "Autonomous package delivery in urban and rural areas, reducing delivery times and costs while optimizing routes using AI algorithms.",
      example: "Amazon Prime Air, Zipline medical deliveries",
    },
    {
      icon: Camera,
      title: "Surveillance & Security",
      description: "Automated patrol systems with facial recognition, anomaly detection, and real-time threat assessment using computer vision.",
      example: "Border patrol, critical infrastructure monitoring",
    },
    {
      icon: Sprout,
      title: "Agriculture",
      description: "Crop monitoring, precision spraying, and yield prediction using multispectral imaging and machine learning models.",
      example: "DJI Agras, precision agriculture platforms",
    },
    {
      icon: AlertTriangle,
      title: "Disaster Response",
      description: "Search and rescue operations with thermal imaging, debris mapping, and survivor detection in hazardous environments.",
      example: "Earthquake rescue, flood assessment",
    },
    {
      icon: Building,
      title: "Infrastructure Inspection",
      description: "Automated inspection of bridges, power lines, and buildings using computer vision to detect defects and structural issues.",
      example: "Bridge inspections, wind turbine maintenance",
    },
    {
      icon: Heart,
      title: "Medical Applications",
      description: "Emergency medical supply delivery, telemedicine in remote areas, and automated external defibrillator (AED) transport.",
      example: "Zipline blood delivery, emergency response",
    },
  ];

  return (
    <section id="applications" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Real-World Applications
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            AI-powered drones are transforming industries worldwide with intelligent automation and unprecedented capabilities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {applications.map((app, index) => (
            <Card
              key={index}
              className="card-gradient border-border hover-lift group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="mb-4 p-4 bg-primary/10 rounded-lg w-fit group-hover:bg-primary/20 transition-colors">
                  <app.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{app.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {app.description}
                </p>
                <div className="pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Example:</span> {app.example}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto card-gradient border border-border rounded-xl p-8 animate-fade-in">
          <h3 className="text-2xl font-bold mb-4 text-center">Industry Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">$40B+</div>
              <p className="text-sm text-muted-foreground">Projected global drone market by 2030</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">30%</div>
              <p className="text-sm text-muted-foreground">Reduction in operational costs across industries</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">10M+</div>
              <p className="text-sm text-muted-foreground">Commercial drones deployed worldwide</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Applications;
