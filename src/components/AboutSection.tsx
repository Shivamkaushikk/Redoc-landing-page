import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Brain, Terminal } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            What is <span className="gradient-text">Redoc</span>?
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Redoc is a desktop code editor built for the AI-first era. Unlike traditional editors 
            with AI plugins, Redoc is designed from the ground up to work with AI agents that 
            understand your entire codebase, create project structures, and make coordinated 
            changes across multiple files — just like a senior developer would.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col items-center p-6 rounded-xl bg-card border border-border"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Context-Aware</h3>
              <p className="text-sm text-muted-foreground">
                AI reads and understands your entire project structure
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center p-6 rounded-xl bg-card border border-border"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Agent-Powered</h3>
              <p className="text-sm text-muted-foreground">
                Autonomous code generation and multi-file editing
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center p-6 rounded-xl bg-card border border-border"
            >
              <div className="w-12 h-12 rounded-xl bg-syntax-green/10 flex items-center justify-center mb-4">
                <Terminal className="w-6 h-6 text-syntax-green" />
              </div>
              <h3 className="font-semibold mb-2">Developer-First</h3>
              <p className="text-sm text-muted-foreground">
                Built on VS Code UX with integrated terminal
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
