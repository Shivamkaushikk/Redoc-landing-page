import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const technologies = [
  { name: "Electron", description: "Desktop Framework" },
  { name: "React", description: "UI Library" },
  { name: "TypeScript", description: "Type Safety" },
  { name: "Monaco Editor", description: "Code Editing" },
  { name: "Rust", description: "Backend Core" },
  { name: "gRPC", description: "Communication" },
  { name: "Groq", description: "AI Provider" },
  { name: "Gemini", description: "AI Provider" },
  { name: "OpenRouter", description: "AI Routing" },
  { name: "xterm.js", description: "Terminal" },
];

const TechStackSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tech-stack" ref={ref} className="py-24 md:py-32 relative bg-card/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Built with modern, performant technologies for the best developer experience
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
              className="tech-badge"
            >
              <span className="font-semibold">{tech.name}</span>
              <span className="text-muted-foreground text-xs">• {tech.description}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="glow-border rounded-xl overflow-hidden">
            <div className="bg-card border border-border rounded-xl p-6 md:p-8">
              <h3 className="text-center text-lg font-semibold mb-6">Architecture Overview</h3>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                {/* Frontend */}
                <div className="space-y-3">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Frontend</div>
                  <div className="bg-secondary/50 rounded-lg p-4 border border-border">
                    <div className="font-mono text-sm text-primary">React + Monaco</div>
                    <div className="text-xs text-muted-foreground mt-1">UI Layer</div>
                  </div>
                </div>

                {/* Communication */}
                <div className="space-y-3 flex flex-col items-center justify-center">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">IPC</div>
                  <div className="w-full flex items-center justify-center">
                    <div className="flex-1 h-px bg-border" />
                    <div className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-mono">
                      gRPC
                    </div>
                    <div className="flex-1 h-px bg-border" />
                  </div>
                </div>

                {/* Backend */}
                <div className="space-y-3">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Backend</div>
                  <div className="bg-secondary/50 rounded-lg p-4 border border-border">
                    <div className="font-mono text-sm text-syntax-orange">Rust Core</div>
                    <div className="text-xs text-muted-foreground mt-1">File System + AI</div>
                  </div>
                </div>
              </div>

              {/* AI Layer */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="text-xs text-muted-foreground uppercase tracking-wider text-center mb-3">AI Providers</div>
                <div className="flex flex-wrap justify-center gap-2">
                  {["Groq", "Gemini", "OpenRouter"].map((provider) => (
                    <span
                      key={provider}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono"
                    >
                      {provider}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStackSection;
