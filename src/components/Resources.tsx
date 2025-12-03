import { ExternalLink, BookOpen, FileText, GraduationCap, Code } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Resources = () => {
  const resources = [
    {
      icon: BookOpen,
      category: "Research Papers",
      items: [
        {
          title: "Vision-based Navigation for Autonomous Drones",
          url: "https://arxiv.org/abs/1906.03233",
          source: "arXiv - Cornell University",
        },
        {
          title: "Deep Learning for Drone Detection and Classification",
          url: "https://ieeexplore.ieee.org/document/9326467",
          source: "IEEE Xplore Digital Library",
        },
        {
          title: "Autonomous Drone Racing with Deep Reinforcement Learning",
          url: "https://www.nature.com/articles/s41586-023-06419-4",
          source: "Nature Journal",
        },
      ],
    },
    {
      icon: GraduationCap,
      category: "Academic Resources",
      items: [
        {
          title: "MIT OpenCourseWare - Introduction to Robotics",
          url: "https://ocw.mit.edu/courses/2-12-introduction-to-robotics-fall-2005/",
          source: "Massachusetts Institute of Technology",
        },
        {
          title: "Stanford CS231n: Computer Vision",
          url: "http://cs231n.stanford.edu/",
          source: "Stanford University",
        },
        {
          title: "Coursera - Robotics: Aerial Robotics",
          url: "https://www.coursera.org/learn/robotics-flight",
          source: "University of Pennsylvania",
        },
      ],
    },
    {
      icon: Code,
      category: "Open Source Projects",
      items: [
        {
          title: "PX4 Autopilot - Open Source Flight Control",
          url: "https://px4.io/",
          source: "PX4 Development Team",
        },
        {
          title: "OpenCV - Computer Vision Library",
          url: "https://opencv.org/",
          source: "Open Source Computer Vision",
        },
        {
          title: "DroneKit - Python API for Drones",
          url: "https://dronekit.io/",
          source: "DroneKit Community",
        },
      ],
    },
    {
      icon: FileText,
      category: "Technical Documentation",
      items: [
        {
          title: "ROS (Robot Operating System) Documentation",
          url: "https://www.ros.org/",
          source: "Open Robotics",
        },
        {
          title: "TensorFlow for Edge Devices",
          url: "https://www.tensorflow.org/lite",
          source: "Google TensorFlow",
        },
        {
          title: "ArduPilot Developer Documentation",
          url: "https://ardupilot.org/dev/",
          source: "ArduPilot Development Team",
        },
      ],
    },
  ];

  return (
    <section id="resources" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Resources & References
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive collection of academic papers, open source projects, and learning resources
          </p>
        </div>

        <div className="space-y-8 max-w-6xl mx-auto">
          {resources.map((resource, index) => (
            <Card
              key={index}
              className="card-gradient border-border hover-lift animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <resource.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{resource.category}</h3>
                </div>

                <div className="space-y-4">
                  {resource.items.map((item, itemIndex) => (
                    <a
                      key={itemIndex}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 p-4 rounded-lg bg-background/50 border border-border hover:border-primary transition-all duration-200 group"
                    >
                      <ExternalLink className="h-5 w-5 text-primary mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">{item.source}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center card-gradient border border-border rounded-xl p-6 max-w-4xl mx-auto animate-fade-in">
          <p className="text-muted-foreground">
            All resources are from reputable academic institutions, research organizations, and open-source communities. Links were verified and accurate as of the project completion date.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Resources;
