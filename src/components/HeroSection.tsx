import { motion } from "framer-motion";
import { Github, Download, Sparkles, Code2 } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-radial-gradient" />

      {/* Floating Code Elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute top-32 left-10 md:left-20 font-mono text-sm text-primary animate-float"
      >
        {"<AI />"}
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute top-48 right-10 md:right-32 font-mono text-sm text-accent animate-float"
        style={{ animationDelay: "1s" }}
      >
        {"fn compile()"}
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-32 left-20 font-mono text-sm text-primary/50 animate-float"
        style={{ animationDelay: "2s" }}
      >
        {"// agent mode"}
      </motion.div>

      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">AI-Powered Code Editor</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            <span className="gradient-text">Redoc</span>
            <br />
            <span className="text-foreground/90">A Cursor-like AI Code Editor</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            An agent-style code editor that understands your entire project.
            Create folders, generate files, and edit code across multiple files —
            all powered by AI.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="https://github.com/Shivamkaushikk/Redoc"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-6 py-3 rounded-xl bg-foreground text-background font-medium transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
            >
              <Github className="w-5 h-5" />
              View on GitHub
            </a>
            <button
              disabled
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-secondary border border-border text-muted-foreground font-medium cursor-not-allowed opacity-70"
            >
              <Download className="w-5 h-5" />
              Download App (Coming Soon)
            </button>
          </motion.div>

          {/* Editor Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-16 md:mt-20"
          >
            <div className="relative glow-border rounded-xl overflow-hidden">
              <div className="glow-box bg-card rounded-xl border border-border overflow-hidden">
                {/* Editor Title Bar */}
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-destructive/80" />
                    <div className="w-3 h-3 rounded-full bg-syntax-yellow/80" />
                    <div className="w-3 h-3 rounded-full bg-syntax-green/80" />
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-xs text-muted-foreground font-mono">main.tsx — Redoc</span>
                  </div>
                </div>

                {/* Editor Content */}
                <div className="p-4 md:p-6 font-mono text-sm">
                  <div className="flex gap-4">
                    {/* Line Numbers */}
                    <div className="text-muted-foreground/50 select-none text-right">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <div key={n}>{n}</div>
                      ))}
                    </div>

                    {/* Code */}
                    <div className="flex-1 text-left overflow-x-auto">
                      <div><span className="text-accent">import</span> {"{"} <span className="text-primary">AI</span> {"}"} <span className="text-accent">from</span> <span className="text-syntax-green">'@redoc/agent'</span>;</div>
                      <div>&nbsp;</div>
                      <div><span className="text-accent">const</span> <span className="text-primary">agent</span> = <span className="text-accent">new</span> <span className="text-syntax-yellow">AI</span>();</div>
                      <div>&nbsp;</div>
                      <div><span className="text-muted-foreground">// AI creates and edits files automatically</span></div>
                      <div><span className="text-accent">await</span> agent.<span className="text-syntax-yellow">run</span>(<span className="text-syntax-green">"Create a React dashboard"</span>);</div>
                      <div>&nbsp;</div>
                      <div><span className="text-muted-foreground">// ✓ Created: src/Dashboard.tsx, src/hooks/useData.ts</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
