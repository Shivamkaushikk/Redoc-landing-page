import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ImageIcon, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const ScreenshotsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedScreenshot, setSelectedScreenshot] = useState<typeof screenshots[0] | null>(null);

  const screenshots = [
    {
      title: "Editor View",
      description: "Monaco-powered code editing with syntax highlighting",
      image: "/screenshots/editor-view.png",
      details: [
        "Built on the robust Monaco Editor engine",
        "Full syntax highlighting for 100+ languages",
        "Minimap and smooth scrolling enabled",
        "Integrated VS Code-like command palette"
      ]
    },
    {
      title: "AI Chat",
      description: "Natural language interface for code generation",
      image: "/screenshots/ai-chat.png",
      details: [
        "Context-aware AI assistance",
        "Generate code snippets instantly",
        "Ask questions about your entire codebase",
        "Seamless history and conversation management"
      ]
    },
    {
      title: "File Explorer",
      description: "Project structure with AI-generated files",
      image: "/screenshots/file-explorer.png",
      details: [
        "Visual file tree with icons",
        "Drag and drop support",
        "Real-time file system updates",
        "Git status indicators integration"
      ]
    },
    {
      title: "Integrated Terminal",
      description: "Full terminal support within the editor",
      image: "/screenshots/terminal.png",
      details: [
        "Multiple terminal tabs support",
        "Full xterm.js integration",
        "Fast and responsive shell access",
        "Theme-matched styling"
      ]
    }
  ];

  return (
    <section id="screenshots" ref={ref} className="py-24 md:py-32 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Screenshots</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A glimpse into the Redoc editor experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {screenshots.map((screenshot, index) => (
            <motion.div
              key={screenshot.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
              onClick={() => setSelectedScreenshot(screenshot)}
            >
              <div className="glow-border rounded-xl overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform duration-300">
                <div className="aspect-video bg-card border border-border rounded-xl flex items-center justify-center relative overflow-hidden">
                  <img
                    src={screenshot.image}
                    alt={screenshot.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <span className="text-white font-medium px-4 py-2 bg-black/50 backdrop-blur-md rounded-full border border-white/10">
                      View Details
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <h3 className="font-semibold mb-1 text-lg">{screenshot.title}</h3>
                <p className="text-sm text-muted-foreground">{screenshot.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <Dialog open={!!selectedScreenshot} onOpenChange={() => setSelectedScreenshot(null)}>
          <DialogContent className="max-w-4xl w-[95vw] bg-card border-border p-0 overflow-hidden">
            {selectedScreenshot && (
              <div className="flex flex-col md:flex-row h-[80vh] md:h-auto">
                {/* Image Section */}
                <div className="w-full md:w-2/3 bg-black/50 flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-border relative">
                  <img
                    src={selectedScreenshot.image}
                    alt={selectedScreenshot.title}
                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                  />
                </div>

                {/* Details Section */}
                <div className="w-full md:w-1/3 p-6 md:p-8 flex flex-col justify-center bg-card">
                  <DialogHeader className="mb-6">
                    <DialogTitle className="text-2xl font-bold gradient-text mb-2">
                      {selectedScreenshot.title}
                    </DialogTitle>
                    <DialogDescription className="text-base text-foreground/80">
                      {selectedScreenshot.description}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Key Highlights</h4>
                    <ul className="space-y-3">
                      {selectedScreenshot.details.map((point, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          <span className="text-muted-foreground leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default ScreenshotsSection;
