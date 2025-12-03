import computerVisionImage from "@/assets/computer-vision.jpg";
import { Eye, Target, Scan, Layers } from "lucide-react";

const ComputerVision = () => {
  const capabilities = [
    {
      icon: Eye,
      title: "Object Detection",
      description: "Real-time identification and classification of objects using YOLO and SSD algorithms",
    },
    {
      icon: Target,
      title: "Target Tracking",
      description: "Continuous monitoring and following of moving objects using Kalman filters and deep learning",
    },
    {
      icon: Scan,
      title: "Scene Understanding",
      description: "Semantic segmentation to understand the environment and identify obstacles",
    },
    {
      icon: Layers,
      title: "Depth Estimation",
      description: "Monocular and stereo vision techniques for 3D environment reconstruction",
    },
  ];

  return (
    <section id="computer-vision" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Computer Vision Systems
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Computer vision enables drones to perceive and understand their environment through cameras and advanced image processing algorithms
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-6 animate-slide-in-left">
            {capabilities.map((capability, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 rounded-lg bg-card border border-border hover-lift"
              >
                <div className="p-3 bg-primary/10 rounded-lg">
                  <capability.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{capability.title}</h3>
                  <p className="text-muted-foreground">{capability.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="animate-slide-in-right">
            <div className="relative rounded-xl overflow-hidden shadow-2xl glow-effect">
              <img
                src={computerVisionImage}
                alt="Computer Vision System"
                className="w-full h-auto"
              />
            </div>
            <div className="mt-6 p-6 card-gradient rounded-lg border border-border">
              <h4 className="text-lg font-bold mb-2">Technical Implementation</h4>
              <p className="text-sm text-muted-foreground">
                Computer vision systems in drones utilize Convolutional Neural Networks (CNNs) trained on millions of images. Popular architectures include ResNet, MobileNet, and EfficientNet, optimized for real-time inference on edge devices. These systems process 30+ frames per second while maintaining accuracy above 90% for object detection tasks.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="card-gradient border border-border rounded-xl p-8 animate-fade-in">
            <h3 className="text-2xl font-bold mb-4">Applications in Computer Science</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-muted-foreground">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Image Processing</h4>
                <p className="text-sm">Gaussian filters, edge detection (Canny, Sobel), and morphological operations for preprocessing</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Feature Extraction</h4>
                <p className="text-sm">SIFT, SURF, ORB algorithms for identifying distinctive image features</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Neural Networks</h4>
                <p className="text-sm">Deep learning frameworks (TensorFlow, PyTorch) for training CNN models</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Optimization</h4>
                <p className="text-sm">Model compression and quantization for efficient on-device inference</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComputerVision;
