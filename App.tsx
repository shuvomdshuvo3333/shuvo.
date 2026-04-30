@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Outfit", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
  
  --color-navy-dark: #020617; /* Slate-950 */
  --color-navy-light: #0f172a; /* Slate-900 */
  --color-accent-purple: #7c3aed; /* Violet-600 */
  --color-accent-cyan: #06b6d4; /* Cyan-500 */
}

@layer utilities {
  .glass {
    @apply bg-white/5 backdrop-blur-xl border border-white/10;
  }
  
  .glass-card {
    @apply bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500;
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  }

  .text-glow-cyan {
    text-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
  }

  .text-glow-purple {
    text-shadow: 0 0 10px rgba(124, 58, 237, 0.5);
  }

  /* 3D Depth Utilities */
  .preserve-3d {
    transform-style: preserve-3d;
  }

  .perspective-1000 {
    perspective: 1000px;
  }

  .rotate-x-12 {
    transform: rotateX(12deg);
  }

  .shadow-3d {
    box-shadow: 
      0 1px 1px hsl(0deg 0% 0% / 0.075),
      0 2px 2px hsl(0deg 0% 0% / 0.075),
      0 4px 4px hsl(0deg 0% 0% / 0.075),
      0 8px 8px hsl(0deg 0% 0% / 0.075),
      0 16px 16px hsl(0deg 0% 0% / 0.075);
  }
}

body {
  @apply bg-navy-dark text-white font-sans selection:bg-accent-cyan selection:text-navy-dark;
  overflow-x: hidden;
}

@keyframes float {
  0% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
  100% { transform: translateY(0px) rotate(0deg); }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float 8s ease-in-out infinite;
  animation-delay: 2s;
}
