import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Bot, FolderTree, Code2, Layers, RefreshCw, Terminal } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI Agent Mode",
    description:
      "The AI doesn't just suggest — it executes. Create entire project structures, generate multiple files, and refactor code across your codebase autonomously.",
    color: "primary",
  },
  {
    icon: FolderTree,
    title: "Project-Wide Understanding",
    description:
      "Redoc's AI reads your entire project context — imports, dependencies, folder structures — to make intelligent, consistent changes.",
    color: "accent",
  },
  {
    icon: Code2,
    title: "VS Code–Style Editor",
    description:
      "Built on Monaco Editor, the same engine behind VS Code. Full syntax highlighting, IntelliSense, and the familiar keybindings you love.",
    color: "green",
  },
  {
    icon: RefreshCw,
    title: "Multi-AI Routing",
    description:
      "Seamlessly routes between Groq, Gemini, and OpenRouter. Automatic fallback ensures you always have AI assistance, even when one service is down.",
    color: "yellow",
  },
  {
    icon: Terminal,
    title: "Integrated Terminal",
    description:
      "Full terminal integration powered by xterm.js. Run commands, install packages, and execute scripts without leaving the editor.",
    color: "orange",
  },
  {
    icon: Layers,
    title: "Multi-File Editing",
    description:
      "Edit multiple files simultaneously. The AI coordinates changes across files to maintain consistency in your codebase.",
    color: "pink",
  },
];

const colorClasses = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent",
  green: "bg-syntax-green/10 text-syntax-green",
  yellow: "bg-syntax-yellow/10 text-syntax-yellow",
  orange: "bg-syntax-orange/10 text-syntax-orange",
  pink: "bg-accent/10 text-accent",
};

const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" ref={ref} className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-radial-gradient opacity-50" />
      
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Key <span className="gradient-text">Features</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Built for developers who want AI that actually understands code
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="feature-card group"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  colorClasses[feature.color as keyof typeof colorClasses]
                }`}
              >
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
