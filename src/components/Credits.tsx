import { Mail, Code2, BookOpen } from "lucide-react";

const Credits = () => {
  return (
    <section className="bg-[#0b1221] text-white py-16 px-6 md:px-12 rounded-3xl shadow-xl mt-12">
      <div className="max-w-4xl mx-auto">

        <div className="flex items-center gap-6 mb-10">
          <div className="w-16 h-16 rounded-full bg-blue-900/40 flex items-center justify-center">
            <Mail size={32} className="text-blue-400" />
          </div>

          <div>
            <h2 className="text-3xl font-bold">Author — Міщенко Василь</h2>
            <p className="text-blue-300 text-lg">
              Student of Vinnytsia National Technical University (VNTU)
            </p>
          </div>
        </div>

        <div className="space-y-10">

          {/* Technical Expertise */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Code2 size={24} className="text-blue-400" />
              <h3 className="text-xl font-semibold">Technical Expertise</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Focused on computer science, artificial intelligence, robotics, computer vision,
              and autonomous systems. Applying academic knowledge to the development of drone
              technologies and intelligent control systems.
            </p>
          </div>

          {/* Research Focus */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <BookOpen size={24} className="text-blue-400" />
              <h3 className="text-xl font-semibold">Research Focus</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Research interests include deep learning, object detection, real-time navigation,
              embedded systems, and computer vision models for autonomous aerial platforms.
            </p>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <BookOpen size={24} className="text-blue-400" />
              <h3 className="text-xl font-semibold">Education</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Currently studying at <span className="text-white font-medium">
              Vinnytsia National Technical University (VNTU)
              </span>, specializing in Computer Science. Actively developing
              projects in robotics, deep learning, and autonomous systems.
            </p>
          </div>

          {/* Contact */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Mail size={24} className="text-blue-400" />
              <h3 className="text-xl font-semibold">Contact</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              For cooperation or inquiries, feel free to reach out using the contacts below:
            </p>

            <ul className="mt-3 space-y-2 text-blue-300">
              <li>Email: <span className="text-white">vasyamishchenko18@gmail.com</span></li>
              <li>Telegram: <span className="text-white">@berserk_bliNchik</span></li>
              <li>Instagram: <span className="text-white">@_e.notix_</span></li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Credits;
