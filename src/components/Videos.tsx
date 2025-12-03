import { Play } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Videos = () => {
  const videos = [
    {
      title: "How AI Powers Autonomous Drones",
      url: "https://www.youtube.com/embed/VCdxqn0fcnE",
      description: "MIT explanation of AI systems in autonomous drones",
    },
    {
      title: "Computer Vision in Drones - Deep Learning",
      url: "https://www.youtube.com/embed/hmVAzxOrdo8",
      description: "Technical overview of computer vision algorithms",
    },
    {
      title: "Autonomous Drone Navigation & SLAM",
      url: "https://www.youtube.com/embed/OrFEGlNhZZg",
      description: "Real-world demonstration of SLAM technology",
    },
    {
      title: "Future of AI Drones - Applications",
      url: "https://www.youtube.com/embed/ux7Ss7W1z34",
      description: "Industry applications and future developments",
    },
  ];

  return (
    <section id="videos" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Video Demonstrations
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Watch real-world demonstrations and technical explanations of AI-powered drone systems
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {videos.map((video, index) => (
            <Card
              key={index}
              className="card-gradient border-border overflow-hidden hover-lift animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-0">
                <div className="relative aspect-video bg-muted">
                  <iframe
                    src={video.url}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                    <Play className="h-5 w-5 text-primary" />
                    {video.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{video.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Videos sourced from educational channels and technology demonstrations on YouTube
          </p>
        </div>
      </div>
    </section>
  );
};

export default Videos;
