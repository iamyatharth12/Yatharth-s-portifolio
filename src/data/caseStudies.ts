export interface FeatureItem {
  title: string;
  description: string;
}

export interface CaseStudyData {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  role: string;
  period: string;
  primaryColor: string; // Tailwind accent border/text e.g. 'emerald-400'
  gradientFrom: string; // e.g. 'emerald-500/10'
  gradientTo: string; // e.g. 'teal-500/05'
  accentText: string; // e.g. 'text-emerald-300'
  shadowGlow: string; // shadow-emerald-500/10
  tags: string[];
  
  heroSubtitle: string;
  problem: string;
  solution: string;
  
  features: FeatureItem[];
  architecture: string;
  journey: string;
  challenges: {
    title: string;
    description: string;
  }[];
  roadmap: {
    title: string;
    description: string;
  }[];
  visualType: 'metrics' | 'compiler' | 'orbits' | 'cinematic';
}

export const CASE_STUDIES: Record<string, CaseStudyData> = {
  'scholr': {
    id: 'scholr',
    title: 'SCHOLR COMPILER',
    subtitle: 'EdTech School Search & Comparison Discovery System',
    category: 'STARTUP MVP',
    role: 'Lead Fullstack Product Developer',
    period: 'Winter 2025 - Present',
    primaryColor: 'emerald-400',
    gradientFrom: 'emerald-500/10',
    gradientTo: 'teal-500/05',
    accentText: 'text-emerald-300',
    shadowGlow: 'hover:shadow-[0_12px_40px_rgba(16,185,129,0.08)]',
    tags: ['Next.js App Router', 'Supabase Realtime', 'PLG Growth Architecture', 'Guwahati Localized MVP', 'TypeScript Foundations'],
    heroSubtitle: ' centrales comparison pipelines for school discovery metrics.',
    problem: 'School admission validation and feature comparisons are notoriously fragmented. Parents spent dozens of hours scraping localized bulletins, unverified social directories, and school leaflets, leading to high friction, outdated information, and decision paralysis.',
    solution: 'Engineered Scholr as a centralized discovery platform offering interactive compare matrices, verified data signals, and a localized school directory. Deployed as a live validation MVP in schools across Guwahati, collecting immediate parent engagement metrics.',
    features: [
      {
        title: 'Multi-Parameter Compare Engine',
        description: 'Enables parents to pin and contrast up to four schools side-by-side on curriculum depth, average teacher ratios, fee transparency, and travel safety coefficients.'
      },
      {
        title: 'Supabase Realtime Pipelines',
        description: 'Orchestrates dynamic seat availability updates and real-time community verification flags, ensuring directory information is instantly refreshed without heavy page reloads.'
      },
      {
        title: 'Trust Signal Verifications',
        description: 'Implements a cryptographic rating checkmark linking to verified school documents, minimizing parent uncertainty and fraud indexes.'
      },
      {
        title: 'Saved Compare Modules & Share Links',
        description: 'Enables families to save custom school charts locally and generate lossless share links to coordinate options across relatives.'
      }
    ],
    architecture: 'Built on Next.js App Router, leveraging Server Components for lightning-fast catalog search indexing, while utilizing dynamic client-side state managers (Framer Motion) for drag-and-drop comparison boards. Supabase serves as a real-time data layer with row-level security parameters separating school management logs and parent ratings.',
    journey: 'Phase 1 involved manually compiling localized data signals and building a raw comparison grid. Phase 2 expanded into user feedback sprints with Guwahati families, indicating a strong demand for seat alert triggers. Phase 3 centered on performance optimization, minimizing edge payload footprints, and implementing lightweight server queries.',
    challenges: [
      {
        title: 'State Synchronization across Side-by-Side Cards',
        description: 'Synchronizing interactive parameters in high-density school matrices caused heavy React re-renders. Solved by hoisting state into a scoped lookup context and using throttled local storage synchronization.'
      },
      {
        title: 'Dynamic Data Density & Layout Collapses',
        description: 'Different schools contained varying degrees of verified attributes, causing row misalignment in grid-based compare pages. Refactored the dashboard using CSS subgrids, aligning each metric row precisely across columns.'
      }
    ],
    roadmap: [
      {
        title: 'Geo-Tracking Route Planner',
        description: 'Calculate average school bus transport times and carbon footprints for personalized route estimation.'
      },
      {
        title: 'Automated Inquiry Dispatcher',
        description: 'One-click application pipeline transmitting parent data packages securely to registrar offices.'
      }
    ],
    visualType: 'metrics'
  },
  'explainx-pro': {
    id: 'explainx-pro',
    title: 'EXPLAINX PRO',
    subtitle: 'Monospaced AI OCR Debugger & Developer Tool Companion',
    category: 'DEVELOPER TOOLING',
    role: 'Lead Compiler & Systems Architect',
    period: 'Winter 2025 - Present',
    primaryColor: 'purple-400',
    gradientFrom: 'purple-500/10',
    gradientTo: 'indigo-500/05',
    accentText: 'text-purple-300',
    shadowGlow: 'hover:shadow-[0_12px_40px_rgba(168,85,247,0.08)]',
    tags: ['AI OCR Pipelines', 'TypeScript AST Analysis', 'Node Worker Threads', 'Monospace UI Architecture', 'VS Code Plugin Concept'],
    heroSubtitle: 'Translating complex stack traces into actionable debugging steps.',
    problem: 'Cryptic command-line errors, raw stack traces, and convoluted compiler warnings force developers into infinite loops of StackOverflow copy-pasting. Juniors spend hours trying to decode memory dumps or async failure cascades.',
    solution: 'Designed ExplainX Pro to convert raw compiler and terminal output into structured visual debugging blocks. By integrating local AST context with high-speed LLM processing, it outputs detailed maps indicating the Problem, Cause, Risk, and Resolution.',
    features: [
      {
        title: 'Structured Exception Parsing',
        description: 'Transforms messy, multi-line stack traces into structured JSON telemetry blocks mapping file paths, line ranges, and exception origins.'
      },
      {
        title: 'AI Translation Context Layers',
        description: 'Translates raw system warnings into structured summaries explaining why the compiler failed, which files are affected, and what exact lines of code to fix.'
      },
      {
        title: 'TypeScript AST Analyzer',
        description: 'Runs localized AST compilers alongside the error log, gathering surrounding function definitions and parameter types to prevent incorrect AI assumptions.'
      },
      {
        title: 'VS Code Extension Roadmap',
        description: 'Designed as a lightweight developer tool conceptualized to reside directly inside the terminal window via workspace plugins.'
      }
    ],
    architecture: 'ExplainX Pro utilizes Node.js Worker Threads for non-blocking file reads and AST parsing. The AI layers are integrated using dynamic model routers, choosing light-weight local models for simple syntax warnings, and upgrading to cloud models for complex async concurrency deadlock analyses.',
    journey: 'Started as a CLI wrapper that parsed standard input streams. Evolved into an interactive web portal where developers drop error payloads. The final prototype utilizes Monaco Editor layers to provide syntax highlighting, showing proposed diff solutions directly inside a side-by-side visual sandbox.',
    challenges: [
      {
        title: 'Parsing Inconsistent CLI Exception Outputs',
        description: 'Different compilers (Rust, gcc, node, python) generate vastly different error formats. Solved by writing a unified Regex-AST normalizer pipeline that maps arbitrary warning formats into standardized error nodes.'
      },
      {
        title: 'Low Latency LLM Processing',
        description: 'Waiting 5+ seconds for a debug response breaks developer focus. Optimized by implementing token-streaming parser channels, rendering diagnostic feedback progressively inside a monospaced log simulator.'
      }
    ],
    roadmap: [
      {
        title: 'One-Click Auto-Patching Plugin',
        description: 'Generate and review patch diffs, applying the fixed code directly inside your workspace with a single key command.'
      },
      {
        title: 'Pre-Commit Telemetry Audits',
        description: 'Analyze commit staged code patterns for potential memory leaks or race conditions before they trigger warning traces.'
      }
    ],
    visualType: 'compiler'
  },
  'aria': {
    id: 'aria',
    title: 'ARIA LOCAL DESKTOP',
    subtitle: 'Offline-First Desktop Companion & Automation Companion',
    category: 'AI SYSTEMS & UTILITIES',
    role: 'Principal AI Technologist',
    period: 'Winter 2025 - Present',
    primaryColor: 'indigo-400',
    gradientFrom: 'indigo-500/10',
    gradientTo: 'purple-500/05',
    accentText: 'text-indigo-300',
    shadowGlow: 'hover:shadow-[0_12px_40px_rgba(99,102,241,0.08)]',
    tags: ['Python / PyQt6 GUI', 'Local-First Ollama', 'OS System Hooks', 'SpeechRecognition API', 'Responsive Audio Spectrums'],
    heroSubtitle: 'Securing productivity with zero-latency offline AI execution.',
    problem: 'Standard AI assistants require active web sockets, raise severe data privacy issues for local operations, and lack direct integration hooks to interact with native desktop OS file directories or launch desktop productivity scripts.',
    solution: 'Created ARIA as a PyQt6 desktop assistant powered by offline local Ollama models. It supports zero-latency speech-to-text dictation, direct system automation, quick app launching, and secure local file directory parsing.',
    features: [
      {
        title: 'Local PyQt6 Interface',
        description: 'Built as a hardware-accelerated desktop overlay displaying concentric neural orbits and real-time responsive frequency nodes.'
      },
      {
        title: 'Offline Ollama Integration',
        description: 'Supports high-speed local inference using Llama-3 and Mistral weights directly on the host GPU, preserving complete data security.'
      },
      {
        title: 'System Hook Automation',
        description: 'Enables voice commands to trigger localized Python scripts, allowing users to launch apps, structure files, and fetch web search data.'
      },
      {
        title: 'Live Audio Spectrum Sync',
        description: 'Transforms microphone feedback into concentric wave visualizations, creating a responsive, interactive environmental response.'
      }
    ],
    architecture: 'Written in Python utilizing PyQt6 for native thread management and canvas rendering. Speech-to-text operates using localized Whisper weights, feeding structured commands to a system router that separates local model chat payloads from system automation scripts.',
    journey: 'Phase 1 explored PyGame canvas rendering for visual concentric waves. Phase 2 transitioned to PyQt6, establishing native system level hook parameters and background listening threads. Phase 3 centered on offline database logs, saving conversational parameters locally in SQLite.',
    challenges: [
      {
        title: 'SpeechRecognition Threading Bottlenecks',
        description: 'Running continuous microphone recording blocked the PyQt UI thread, causing sluggish visual wave animations. Solved by spawning a dedicated Python QThread, passing transcribed text to the GUI thread via custom PyQt signals.'
      },
      {
        title: 'Local Model Concurrency Deadlocks',
        description: 'Spawning large local models caused host CPU/GPU spiking during heavy visual updates. Implemented a dynamic model throttling script that lowers model thread priorities during animation peak periods.'
      }
    ],
    roadmap: [
      {
        title: 'Advanced Vector DB Directory Sync',
        description: 'Index local directories to query desktop files, manuals, and code repositories completely offline.'
      },
      {
        title: 'Automated Local Script Writer',
        description: 'Empower ARIA to write, test, and run shell helper scripts inside isolated local sandboxes.'
      }
    ],
    visualType: 'orbits'
  },
  'the-last-run': {
    id: 'the-last-run',
    title: 'THE LAST RUN',
    subtitle: 'Cinematic Storyboard & Interactive Heist Racing Simulation',
    category: 'CINEMATIC EXPERIMENT',
    role: 'Lead Game Technologist',
    period: 'Winter 2025',
    primaryColor: 'slate-400',
    gradientFrom: 'slate-500/10',
    gradientTo: 'slate-450/05',
    accentText: 'text-slate-300',
    shadowGlow: 'hover:shadow-[0_12px_40px_rgba(148,163,184,0.08)]',
    tags: ['WebGL Storyboard', 'GSAP Timeline Choreography', 'Web Audio APIs', 'Wide Aspect Ratio Layouts', 'HTML5 Game Loops'],
    heroSubtitle: 'Cinematic game telemetry driven by responsive frontend audio.',
    problem: 'Portfolio game demos often lack cinematic visual direction, presenting flat layouts and standard templates that fail to engage creative clients or tell a compelling mechanical story.',
    solution: 'Designed The Last Run as an immersive wide aspect ratio storyboard simulation. It links WebGL timeline controllers to responsive web synthesizers, displaying dramatic timecode overlays, audio waves, and cinematic transitions.',
    features: [
      {
        title: '75mm Letterbox Grid',
        description: 'Utilizes dramatic 16:9 cinematic storyboard grids with real-time video recorder overlays, ISO specs, and timecode counters.'
      },
      {
        title: 'GSAP Choreography Engine',
        description: 'Orchestrates complex multi-layer camera zooms and particle speed adjustments relative to mock acceleration timelines.'
      },
      {
        title: 'Web Audio Synth Layers',
        description: 'Synthesizes engine revs and electronic heist frequencies directly inside the browser using lightweight web oscillators.'
      },
      {
        title: 'FWA Visual Inspiration',
        description: 'Designed around raw dark atmospheric lighting, spotlight overlays, and Specular glass panels to mimic elite gaming experiences.'
      }
    ],
    architecture: 'Constructed using an HTML5 Canvas layer driven by WebGL shader maps for high-performance environmental smoke and speed particle repulsions. GSAP handles camera tracking parameters, syncing audio volume envelopes with the core animation loops.',
    journey: 'Started as a simple top-down racing loop script. Transitioned into a linear widescreen cinematic interactive storytelling portal. Focused heavily on balancing multi-layered asset loading to guarantee immediate page interaction.',
    challenges: [
      {
        title: 'Browser Audio Autoplay Policies',
        description: 'Browsers block synthesized audio channels prior to user interaction. Solved by introducing a cinematic "Click to Play Rec" trigger that initializes the Web Audio Context seamlessly on first click.'
      },
      {
        title: 'WebGL Layer Battery Drains',
        description: 'High-speed speed shaders caused thermal spikes on mobile devices. Implemented dynamic performance sampling, shutting down active particle loops when elements scroll out of active viewport coordinates.'
      }
    ],
    roadmap: [
      {
        title: 'Full 3D WebGL Storyboard',
        description: 'Integrate lightweight Three.js models to allow users to interactively rotate cinematic racing grids.'
      },
      {
        title: 'Real-time Multiplayer Races',
        description: 'Spawning WebSockets peer Racing rooms to compete in basic heist timelines.'
      }
    ],
    visualType: 'cinematic'
  }
};
