import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { createPortal } from 'react-dom';
import { 
  Terminal, User, FileText, Code, Mail, X, Minus, Square, Power, 
  Wifi, Battery, Volume2, Search, Globe, Folder, Cpu, 
  Music, Camera, Gamepad2, Info, Github, Linkedin, Instagram, Send, ChevronRight,
  Cloud, Wind, Thermometer, HardDrive, Disc, BellOff, SkipBack, SkipForward, Play, Pause,
  RefreshCw, Image as ImageIcon, Settings, Monitor, Clock, Bluetooth, LogOut, Lock, ArrowRight, ArrowLeft,
  Briefcase, TrendingUp, BarChart, Target, VolumeX, WifiOff, BatteryCharging, AlertCircle, 
  Layers, Palette, Shield, Moon, Sun, Terminal as TerminalIcon
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

// ==========================================
// 1. ASSETS & CONSTANTS
// ==========================================

const WALLPAPERS = [
  "https://i.postimg.cc/6pZMWRt6/wallpaper.jpg", 
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=2074&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
];

const ALBUM_ART_URL = "https://i.postimg.cc/6QVGM9V8/download-(1).jpg"; 

// Audio Sources
// NOTE: For local use, ensure "My Way (2008 Remastered).mp3" is in your /public folder
// URL encoded path for better compatibility
const AUDIO_SRC = "/MyWay.mp3"; 
const FALLBACK_AUDIO_SRC = "https://ia800305.us.archive.org/30/items/FrankSinatra-MyWay/01_My_Way.mp3"; 

// ==========================================
// 2. CONTEXT DEFINITIONS
// ==========================================

const WindowContext = createContext();
const ThemeContext = createContext();

const useWindowManager = () => useContext(WindowContext);
const useTheme = () => useContext(ThemeContext);

function WindowManagerProvider({ children }) {
  const [windows, setWindows] = useState([]);
  const [focusedWindowId, setFocusedWindowId] = useState(null);

  const openWindow = (id, title, component, icon) => {
    if (windows.find(w => w.id === id)) {
      setFocusedWindowId(id);
      // Bring to front logic
      setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: Math.max(...prev.map(p => p.zIndex || 0), 0) + 1 } : w));
      return;
    }
    const maxZ = Math.max(...windows.map(w => w.zIndex || 0), 0);
    setWindows([...windows, { id, title, component, icon, zIndex: maxZ + 1 }]);
    setFocusedWindowId(id);
  };

  const closeWindow = (id) => {
    setWindows(prev => prev.filter(w => w.id !== id));
  };

  const focusWindow = (id) => {
      setFocusedWindowId(id);
      setWindows(prev => {
          const maxZ = Math.max(...prev.map(w => w.zIndex || 0), 0);
          return prev.map(w => w.id === id ? { ...w, zIndex: maxZ + 1 } : w);
      });
  };

  return (
    <WindowContext.Provider value={{ windows, openWindow, closeWindow, focusWindow, focusedWindowId }}>
      {children}
    </WindowContext.Provider>
  );
}

// ==========================================
// 3. HELPER COMPONENTS & EFFECTS
// ==========================================

const MatrixRain = () => {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const resize = () => {
            if (canvas && canvas.parentElement) {
                canvas.width = canvas.parentElement.clientWidth;
                canvas.height = canvas.parentElement.clientHeight;
            }
        };
        resize();
        window.addEventListener('resize', resize);
        const columns = Math.floor(canvas.width / 20);
        const drops = Array(columns).fill(0).map(() => Math.random() * -100);
        
        const draw = () => {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#0f0';
            ctx.font = '15px monospace';
            
            for (let i = 0; i < drops.length; i++) {
                const text = String.fromCharCode(0x30A0 + Math.random() * 96);
                ctx.fillText(text, i * 20, drops[i] * 20);
                if (drops[i] * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            }
        };
        
        const interval = setInterval(draw, 50);
        return () => { 
            clearInterval(interval); 
            window.removeEventListener('resize', resize); 
        };
    }, []);
    
    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-20 z-0" />;
};

const AudioVisualizer = ({ isPlaying }) => {
    return (
        <div className="flex items-end gap-0.5 h-4">
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    className="w-1 bg-green-500"
                    animate={isPlaying ? {
                        height: [4, 16, 8, 12, 4],
                    } : { height: 2 }}
                    transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: i * 0.1,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
};

const KaliLogo = ({ size, className, glow = false }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    className={`${className} ${glow ? 'drop-shadow-[0_0_10px_rgba(56,189,248,0.8)]' : ''}`} 
    fill="currentColor"
    style={glow ? { filter: 'drop-shadow(0 0 8px rgba(34, 211, 238, 0.6))' } : {}}
  >
    <path d="M12.778 5.943s-1.97-.13-5.327.92c-3.42 1.07-5.36 2.587-5.36 2.587s5.098-2.847 10.852-3.008zm7.351 3.095l.257-.017s-1.468-1.78-4.278-2.648c1.58.642 2.954 1.493 4.021 2.665zm.42.74c.039-.068.166.217.263.337.004.024.01.039-.045.027-.005-.025-.013-.032-.013-.032s-.135-.08-.177-.137c-.041-.057-.049-.157-.028-.195zm3.448 8.479s.312-3.578-5.31-4.403a18.277 18.277 0 0 0-2.524-.187c-4.506.06-4.67-5.197-1.275-5.462 1.407-.116 3.087.643 4.73 1.408-.007.204.002.385.136.552.134.168.648.35.813.445.164.094.691.43 1.014.85.07-.131.654-.512.654-.512s-.14.003-.465-.119c-.326-.122-.713-.49-.722-.511-.01-.022-.015-.055.06-.07.059-.049-.072-.207-.13-.265-.058-.058-.445-.716-.454-.73-.009-.016-.012-.031-.04-.05-.085-.027-.46.04-.46.04s-.575-.283-.774-.893c.003.107-.099.224 0 .469-.3-.127-.558-.344-.762-.88-.12.305 0 .499 0 .499s-.707-.198-.82-.85c-.124.293 0 .469 0 .469s-1.153-.602-3.069-.61c-1.283-.118-1.55-2.374-1.43-2.754 0 0-1.85-.975-5.493-1.406-3.642-.43-6.628-.065-6.628-.065s6.45-.31 11.617 1.783c.176.785.704 2.094.989 2.723-.815.563-1.733 1.092-1.876 2.97-.143 1.878 1.472 3.53 3.474 3.58 1.9.102 3.214.116 4.806.942 1.52.84 2.766 3.4 2.89 5.703.132-1.709-.509-5.383-3.5-6.498 4.181.732 4.549 3.832 4.549 3.832zM12.68 5.663l-.15-.485s-2.484-.441-5.822-.204C3.37 5.211 0 6.38 0 6.38s6.896-1.735 12.68-.717Z" />
  </svg>
);

const PacmanIcon = ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21.21 15.89A10 10 0 1 1 8 2.83" fill="currentColor" stroke="none" />
        <path d="M22 12A10 10 0 0 0 12 2v10z" fill="transparent" stroke="none" />
    </svg>
);

const VerticalSlider = ({ icon: Icon, value, onChange, color = "bg-white" }) => {
    const sliderRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    const updateValue = (clientY) => {
        if (!sliderRef.current) return;
        const rect = sliderRef.current.getBoundingClientRect();
        const height = rect.height;
        const bottom = rect.bottom;
        let percentage = ((bottom - clientY) / height) * 100;
        percentage = Math.max(0, Math.min(100, percentage));
        onChange(Math.round(percentage));
    };

    const handleMouseDown = (e) => {
        setIsDragging(true);
        updateValue(e.clientY);
        e.preventDefault(); 
    };

    const handleTouchStart = (e) => {
      setIsDragging(true);
      updateValue(e.touches[0].clientY);
      e.preventDefault();
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (isDragging) updateValue(e.clientY);
        };
        const handleTouchMove = (e) => {
          if (isDragging) updateValue(e.touches[0].clientY);
        };
        const handleMouseUp = () => {
            setIsDragging(false);
        };

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            window.addEventListener('touchmove', handleTouchMove);
            window.addEventListener('touchend', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', handleMouseUp);
        };
    }, [isDragging]);

    return (
        <div 
            ref={sliderRef}
            className="h-48 w-12 bg-black/40 rounded-full relative overflow-hidden group cursor-pointer border border-white/10"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
        >
            <div 
                className={`absolute bottom-0 w-full transition-all duration-75 ease-linear ${color} ${isDragging ? 'brightness-110' : 'opacity-80 group-hover:opacity-100'}`} 
                style={{ height: `${value}%` }} 
            />
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none mix-blend-difference">
                <Icon size={20} className="text-white drop-shadow-md" />
            </div>
             <div className="absolute top-2 left-1/2 -translate-x-1/2 pointer-events-none text-[10px] text-white/50 font-mono">
                {value}%
            </div>
        </div>
    );
};

const StatCircle = ({ icon: Icon, value }) => (
    <div className="w-full aspect-square bg-[#1f1f1f] rounded-2xl flex items-center justify-center relative shadow-lg group">
        <svg className="w-full h-full p-4 transform -rotate-90 drop-shadow-lg" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="28" stroke="#333" strokeWidth="4" fill="none" />
            <circle cx="32" cy="32" r="28" stroke="white" strokeWidth="4" fill="none" strokeDasharray={175} strokeDashoffset={175 - (175 * value) / 100} strokeLinecap="round" className="opacity-90 transition-all duration-1000 ease-out group-hover:opacity-100" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
            <Icon size={24} className="text-white drop-shadow-md transition-transform duration-300 group-hover:scale-110" />
        </div>
    </div>
);

// ==========================================
// 4. APPLICATION COMPONENTS
// ==========================================

const TerminalApp = () => {
  const { isDarkMode } = useTheme();
  const [history, setHistory] = useState([
      { type: 'system', content: 'Kali GNU/Linux Rolling kali-portfolio tty1' },
      { type: 'info', content: 'Welcome to Kali Linux. Type "help" for a list of commands.' },
  ]);
  const [input, setInput] = useState("");
  const [currentPath, setCurrentPath] = useState("~");
  const [showMatrix, setShowMatrix] = useState(false);
  const bottomRef = useRef(null);

  // Sound Effect for Typing
  const playTypeSound = () => {
      // Create a short beep if file missing, or try playing file
      // Simplified for demo: Just visual feedback or console log for now if no file
      // Real implementation needs 'typing.mp3' in public folder
  };

  const fileSystem = {
      "~": {
          type: "dir",
          children: {
              "projects": { type: "dir", children: {
                  "portfolio.txt": { type: "file", content: "This portfolio! Built with React & Framer Motion." },
                  "scanner.py": { type: "file", content: "# Placeholder for Vulnerability Scanner code..." }
              }},
              "skills.md": { type: "file", content: "Frontend: React, Tailwind\nBackend: Node.js, Python\nSecurity: Burp Suite, Metasploit" },
              "contact.txt": { type: "file", content: "Email: Lekhrajtanwar0406@gmail.com\nPhone: +91 9399789404" },
              "about.txt": { type: "file", content: "Digital Marketing Executive with a knack for automation." }
          }
      }
  };

  const getDir = (path) => {
      if (path === "~") return fileSystem["~"];
      if (path.startsWith("~/") && fileSystem["~"].children[path.split("/")[1]]) {
         return fileSystem["~"].children[path.split("/")[1]];
      }
      return null;
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [history]);

  const handleCommand = (e) => {
      if (e.key === 'Enter') {
          const cmdLine = input.trim();
          const parts = cmdLine.split(" ");
          const cmd = parts[0].toLowerCase();
          const args = parts.slice(1);

          setHistory(prev => [...prev, { type: 'user', content: `visitor@kali:${currentPath}$ ${cmdLine}` }]);
          
          if (cmd === 'help') {
              setHistory(prev => [...prev, { type: 'text', content: 'Available commands:\n  help    - Show this help message\n  ls      - List directory contents\n  cd      - Change directory\n  cat     - Print file content\n  clear   - Clear terminal screen\n  whoami  - Print current user\n  date    - Print current date/time\n  matrix  - Toggle Matrix effect' }]);
          } else if (cmd === 'clear') {
              setHistory([]);
          } else if (cmd === 'whoami') {
              setHistory(prev => [...prev, { type: 'text', content: 'root' }]);
          } else if (cmd === 'date') {
              setHistory(prev => [...prev, { type: 'text', content: new Date().toString() }]);
          } else if (cmd === 'ls') {
              const dir = getDir(currentPath);
              if (dir && dir.type === 'dir') {
                  const items = Object.keys(dir.children).map(k => {
                      const isDir = dir.children[k].type === 'dir';
                      return `<span class="${isDir ? 'text-blue-400 font-bold' : 'text-white'}">${k}${isDir ? '/' : ''}</span>`;
                  }).join('  ');
                  setHistory(prev => [...prev, { type: 'html', content: items }]);
              } else {
                  setHistory(prev => [...prev, { type: 'error', content: `Error accessing directory` }]);
              }
          } else if (cmd === 'cd') {
              const target = args[0];
              if (!target || target === "~") {
                  setCurrentPath("~");
              } else if (target === "..") {
                  setCurrentPath("~"); 
              } else {
                   const dir = getDir(currentPath);
                   if (dir && dir.children[target] && dir.children[target].type === 'dir') {
                       setCurrentPath(currentPath === "~" ? `~/${target}` : target);
                   } else {
                       setHistory(prev => [...prev, { type: 'error', content: `cd: ${target}: No such directory` }]);
                   }
              }
          } else if (cmd === 'cat') {
              const target = args[0];
              const dir = getDir(currentPath);
              if (dir && dir.children[target] && dir.children[target].type === 'file') {
                  setHistory(prev => [...prev, { type: 'text', content: dir.children[target].content }]);
              } else {
                  setHistory(prev => [...prev, { type: 'error', content: `cat: ${target}: No such file` }]);
              }
          } else if (cmd === 'neofetch') {
              setHistory(prev => [...prev, { type: 'component', content: <div className="flex gap-4 text-xs md:text-sm my-2">
                 <div className="text-blue-500 hidden sm:block"><KaliLogo size={100} /></div>
                 <div className="text-current">
                    <div><span className="text-blue-500 font-bold">lekhraj@kali-portfolio</span></div>
                    <div>-----------------------</div>
                    <div><span className="text-blue-500 font-bold">Role</span>: Digital Marketing Executive</div>
                    <div><span className="text-blue-500 font-bold">Host</span>: SRJ Solution LLC</div>
                    <div><span className="text-blue-500 font-bold">Uptime</span>: 1 Year</div>
                    <div><span className="text-blue-500 font-bold">Theme</span>: {isDarkMode ? 'Dark' : 'Light'}</div>
                 </div>
              </div>}]);
          } else if (cmd === 'sudo') {
              setHistory(prev => [...prev, { type: 'error', content: 'visitor is not in the sudoers file. This incident will be reported.' }]);
          } else if (cmd === 'matrix') {
              setShowMatrix(prev => !prev);
              setHistory(prev => [...prev, { type: 'text', content: showMatrix ? 'Matrix mode disabled.' : 'Matrix mode enabled. Follow the white rabbit.' }]);
          } else if (cmd) {
              setHistory(prev => [...prev, { type: 'error', content: `bash: ${cmd}: command not found` }]);
          }
          setInput("");
      }
      playTypeSound();
  };

  return (
  <div className={`h-full font-mono p-4 text-sm overflow-auto relative ${isDarkMode ? 'bg-[#0c0c0c] text-green-500' : 'bg-white text-black'}`} onClick={() => document.getElementById('term-input')?.focus()}>
    {showMatrix && <MatrixRain />}
    <div className="relative z-10">
        {history.map((h, i) => (
            <div key={i} className={`mb-1 ${h.type === 'error' ? 'text-red-500' : h.type === 'user' ? 'text-blue-400 font-bold' : ''}`}>
                {h.type === 'html' ? <div dangerouslySetInnerHTML={{__html: h.content}} /> : h.type === 'component' ? h.content : h.content}
            </div>
        ))}
        <div className="flex items-center mt-2">
        <span className="text-blue-500 font-bold mr-2">visitor@kali:{currentPath}$</span>
        <input 
            id="term-input"
            className={`bg-transparent border-none outline-none flex-1 font-bold ${isDarkMode ? 'text-gray-100 caret-green-500' : 'text-gray-900 caret-black'}`}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleCommand}
            autoFocus
            autoComplete="off"
        />
        </div>
    </div>
    <div ref={bottomRef} />
  </div>
)};

const AboutApp = () => {
    const { isDarkMode } = useTheme();
    return (
    <div className={`h-full w-full font-mono p-4 md:p-8 overflow-y-auto overflow-x-hidden selection:bg-[#3d4451] selection:text-white ${isDarkMode ? 'bg-[#0d1117] text-white' : 'bg-gray-50 text-gray-900'}`}>
        <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-32 h-32 bg-gray-800 rounded-full border-2 border-blue-500 overflow-hidden shrink-0">
               <div className="w-full h-full flex items-center justify-center bg-gray-700 text-3xl font-bold text-gray-400">LT</div>
            </div>
            <div className="space-y-4">
                <h1 className="text-3xl font-bold text-blue-400">Lekhraj Tanwar</h1>
                <h2 className={`text-xl ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Digital Marketing & Consumer Operations</h2>
                <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    <div>📍 Indore, India | Dubai</div>
                    <div>📧 Lekhrajtanwar0406@gmail.com</div>
                    <div>📱 +91 9399789404</div>
                </div>
            </div>
        </div>
        <div className="mt-8 space-y-6">
            <div>
                <h3 className="text-blue-500 font-bold border-b border-gray-700 pb-1 mb-2">Professional Summary</h3>
                <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'} text-sm leading-relaxed`}>
                    Results-oriented Digital Marketing Executive with one year of intensive experience in the Dubai telecommunications market. 
                    Specialized in performance marketing, lead generation, and leveraging AI tools to automate workflows. 
                    Proven track record of managing high-budget ad accounts for DU Telecom products, achieving up to 2.5X conversion rates.
                </p>
            </div>
            <div>
                <h3 className="text-green-500 font-bold border-b border-gray-700 pb-1 mb-2">Education</h3>
                <div className="text-sm">
                    <div className={`${isDarkMode ? 'text-white' : 'text-black'} font-bold`}>General Nursing and Midwifery (GNM)</div>
                    <div className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Sanjivani College of Nursing | Tirla, Dhar, Madhya Pradesh</div>
                </div>
            </div>
        </div>
    </div>
)};

const SkillsApp = () => {
    const { isDarkMode } = useTheme();
    return (
    <div className={`h-full w-full p-6 overflow-y-auto ${isDarkMode ? 'bg-[#1e1e1e] text-white' : 'bg-gray-100 text-gray-900'}`}>
        <h2 className={`text-2xl font-bold mb-6 border-b border-gray-700 pb-2 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
            <Cpu className="text-purple-500" /> Core Competencies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`${isDarkMode ? 'bg-[#2d2d2d] border-gray-700' : 'bg-white border-gray-200 shadow-sm'} p-4 rounded border hover:border-blue-500 transition-colors`}>
                <h3 className="text-blue-400 font-bold mb-3 flex items-center gap-2"><Target size={18}/> Performance Marketing</h3>
                <div className="flex flex-wrap gap-2">
                    {["Google Ads", "Meta Business Manager", "High-Budget Ad Accounts", "A/B Testing"].map(s => (
                        <span key={s} className={`px-2 py-1 text-xs rounded border ${isDarkMode ? 'bg-blue-900/30 text-blue-200 border-blue-800' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>{s}</span>
                    ))}
                </div>
            </div>
            <div className={`${isDarkMode ? 'bg-[#2d2d2d] border-gray-700' : 'bg-white border-gray-200 shadow-sm'} p-4 rounded border hover:border-green-500 transition-colors`}>
                <h3 className="text-green-400 font-bold mb-3 flex items-center gap-2"><TrendingUp size={18}/> Lead Generation</h3>
                <div className="flex flex-wrap gap-2">
                    {["B2C & B2B Lead Gen", "CRM Management", "WhatsApp Marketing", "Funnel Optimization"].map(s => (
                        <span key={s} className={`px-2 py-1 text-xs rounded border ${isDarkMode ? 'bg-green-900/30 text-green-200 border-green-800' : 'bg-green-50 text-green-700 border-green-200'}`}>{s}</span>
                    ))}
                </div>
            </div>
            <div className={`${isDarkMode ? 'bg-[#2d2d2d] border-gray-700' : 'bg-white border-gray-200 shadow-sm'} p-4 rounded border hover:border-yellow-500 transition-colors`}>
                <h3 className="text-yellow-400 font-bold mb-3 flex items-center gap-2"><BarChart size={18}/> Analytics & R&D</h3>
                <div className="flex flex-wrap gap-2">
                    {["Google Analytics", "Looker Studio", "Competitor Analysis", "Consumer Journey Mapping"].map(s => (
                        <span key={s} className={`px-2 py-1 text-xs rounded border ${isDarkMode ? 'bg-yellow-900/30 text-yellow-200 border-yellow-800' : 'bg-yellow-50 text-yellow-700 border-yellow-200'}`}>{s}</span>
                    ))}
                </div>
            </div>
             <div className={`${isDarkMode ? 'bg-[#2d2d2d] border-gray-700' : 'bg-white border-gray-200 shadow-sm'} p-4 rounded border hover:border-pink-500 transition-colors`}>
                <h3 className="text-pink-400 font-bold mb-3 flex items-center gap-2"><Briefcase size={18}/> Creative & AI</h3>
                <div className="flex flex-wrap gap-2">
                    {["AI Automation", "Canva/Illustrator", "UI/UX Basics", "Workflow Automation"].map(s => (
                        <span key={s} className={`px-2 py-1 text-xs rounded border ${isDarkMode ? 'bg-pink-900/30 text-pink-200 border-pink-800' : 'bg-pink-50 text-pink-700 border-pink-200'}`}>{s}</span>
                    ))}
                </div>
            </div>
        </div>
    </div>
)};

const ChromeApp = () => {
  const [url, setUrl] = useState('https://www.google.com/webhp?igu=1');
  const [inputUrl, setInputUrl] = useState('https://www.google.com');
  const [isLoading, setIsLoading] = useState(false);

  const handleNavigate = (e) => {
    if (e.key === 'Enter') {
      let target = inputUrl;
      if (!target.startsWith('http')) {
        target = 'https://' + target;
      }
      setUrl(target);
      setIsLoading(true);
    }
  };

  const handleRefresh = () => {
    const current = url;
    setUrl('');
    setTimeout(() => setUrl(current), 100);
  };

  return (
    <div className="h-full flex flex-col bg-white text-black">
      <div className="bg-slate-100 border-b border-slate-300 p-2 flex items-center gap-2 text-sm">
         <div className="flex gap-1 mr-2 text-slate-500">
            <button className="p-1 hover:bg-slate-200 rounded"><ArrowLeft size={14} /></button>
            <button className="p-1 hover:bg-slate-200 rounded"><ArrowRight size={14} /></button>
            <button onClick={handleRefresh} className="p-1 hover:bg-slate-200 rounded"><RefreshCw size={14} /></button>
         </div>
         <div className="flex-1 bg-white border border-slate-300 rounded-full px-3 py-1 flex items-center text-slate-600 focus-within:ring-2 focus-within:ring-blue-400 focus-within:border-transparent transition-all shadow-sm">
           <Globe size={12} className="mr-2 text-slate-400" />
           <input 
              className="w-full outline-none bg-transparent text-sm text-slate-700"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              onKeyDown={handleNavigate}
              placeholder="Search or enter address"
           />
         </div>
      </div>
      <div className="flex-1 bg-slate-50 relative overflow-hidden">
         {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-10">
               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
         )}
         <iframe 
            src={url} 
            className="w-full h-full border-none"
            onLoad={() => setIsLoading(false)}
            title="Browser"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
         />
      </div>
    </div>
  );
};

const VSCodeApp = () => (
  <div className="h-full flex bg-[#1e1e1e] text-white font-mono text-sm">
     {/* Sidebar */}
     <div className="w-12 border-r border-[#333] flex flex-col items-center py-4 gap-4 text-gray-500">
        <FileText size={24} className="text-white" />
        <Search size={24} />
        <Github size={24} />
     </div>
     {/* File Explorer */}
     <div className="w-48 bg-[#252526] p-2 hidden md:block">
        <div className="text-xs uppercase font-bold text-gray-400 mb-2">Explorer</div>
        <div className="pl-2">
           <div className="flex items-center gap-1 text-blue-400 mb-1"><ChevronRight size={12} /> MARKETING-OPS</div>
           <div className="pl-4 flex flex-col gap-1 text-gray-300">
              <div className="flex items-center gap-1"><span className="text-yellow-400">{'{ }'}</span> profile.json</div>
              <div className="flex items-center gap-1"><span className="text-blue-400">#</span> strategies.md</div>
              <div className="flex items-center gap-1"><span className="text-green-400">JS</span> automation.js</div>
           </div>
        </div>
     </div>
     {/* Editor */}
     <div className="flex-1 p-4 overflow-auto">
        <div className="text-gray-500">// User Profile Configuration</div>
        <div className="mt-2">
           <span className="text-pink-500">{'{'}</span>
        </div>
        <div className="pl-4">
           <span className="text-blue-300">"name"</span>: <span className="text-green-400">"Lekhraj Tanwar"</span>,
        </div>
        <div className="pl-4">
           <span className="text-blue-300">"role"</span>: <span className="text-green-400">"Digital Marketing Executive"</span>,
        </div>
        <div className="pl-4">
           <span className="text-blue-300">"company"</span>: <span className="text-green-400">"SRJ Solution LLC (DU Channel Partner)"</span>,
        </div>
        <div className="pl-4">
           <span className="text-blue-300">"achievements"</span>: [
        </div>
        <div className="pl-8">
           <span className="text-green-400">"Reduced Cost Per Lead (CPL) by 30%"</span>,
        </div>
        <div className="pl-8">
           <span className="text-green-400">"Managed 40K+ daily ad spend"</span>,
        </div>
        <div className="pl-8">
           <span className="text-green-400">"Achieved 2.5X conversion rates"</span>
        </div>
        <div className="pl-4">
           ],
        </div>
        <div className="pl-4">
           <span className="text-blue-300">"tools"</span>: <span className="text-green-400">["AI", "CRM", "Meta Ads", "Google Ads"]</span>
        </div>
        <div><span className="text-pink-500">{'}'}</span></div>
     </div>
  </div>
);

const ExperienceApp = () => (
  <div className="h-full bg-[#2d2d2d] text-white flex flex-col">
     <div className="bg-[#333] p-2 border-b border-black flex gap-2">
        <div className="px-3 py-1 bg-[#444] rounded text-sm">/home/lekhraj/work-experience</div>
     </div>
     <div className="p-6 overflow-auto">
        <h2 className="text-2xl font-bold mb-6 border-b border-gray-600 pb-2">Professional Experience</h2>
        <div className="mb-6">
            <h3 className="text-xl text-blue-400 font-bold">Digital Marketing Executive</h3>
            <div className="text-gray-300 text-sm mb-2">SRJ SOLUTION LLC (DU CHANNEL PARTNER) | Jan 2025 - Present</div>
            <div className="text-gray-400 text-xs italic mb-4">Dubai - Indore</div>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-200">
                <li><span className="text-green-400 font-bold">Campaign Management:</span> Managing B2C/B2B lead generation for DU Telecom, consistently meeting targets.</li>
                <li><span className="text-green-400 font-bold">Performance Optimization:</span> Conducting A/B testing to improve CTR and lower Cost Per Lead (CPL).</li>
                <li><span className="text-green-400 font-bold">AI & Automation:</span> Integrated AI tools to automate tasks, reducing manual effort.</li>
                <li><span className="text-green-400 font-bold">Market R&D:</span> Competitor analysis for Dubai telecom trends and SEO implementation.</li>
                <li><span className="text-green-400 font-bold">Budget Management:</span> Managed 40K+ daily ad spend across Meta platforms.</li>
            </ul>
        </div>
     </div>
  </div>
);

const SettingsApp = () => {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
    <div className={`h-full w-full p-6 overflow-auto ${isDarkMode ? 'bg-[#1e1e1e] text-white' : 'bg-gray-50 text-gray-900'}`}>
        <h2 className={`text-2xl font-bold mb-6 border-b pb-2 flex items-center gap-2 ${isDarkMode ? 'border-gray-700 text-white' : 'border-gray-300 text-black'}`}>
            <Settings size={24} className="text-gray-400" /> Settings
        </h2>

        <div className="space-y-6">
            <div className={`p-4 rounded-lg border ${isDarkMode ? 'bg-[#2d2d2d] border-gray-700' : 'bg-white border-gray-200 shadow-sm'}`}>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-blue-400"><Palette size={18} /> Appearance</h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-sm">Theme</span>
                        <button 
                            onClick={toggleTheme}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-black'}`}
                        >
                            {isDarkMode ? <Moon size={14} /> : <Sun size={14} />}
                            {isDarkMode ? 'Dark Mode' : 'Light Mode'}
                        </button>
                    </div>
                </div>
            </div>

            <div className={`p-4 rounded-lg border ${isDarkMode ? 'bg-[#2d2d2d] border-gray-700' : 'bg-white border-gray-200 shadow-sm'}`}>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-green-400"><Shield size={18} /> Privacy</h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-sm">Location Services</span>
                        <div className="w-10 h-5 bg-green-500 rounded-full relative cursor-pointer">
                            <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>

             <div className={`p-4 rounded-lg border ${isDarkMode ? 'bg-[#2d2d2d] border-gray-700' : 'bg-white border-gray-200 shadow-sm'}`}>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-purple-400"><Layers size={18} /> System</h3>
                <div className="text-xs text-gray-500 space-y-1">
                    <p>OS: Kali Portfolio v2025.1</p>
                    <p>Kernel: React 18.2.0</p>
                    <p>Uptime: Since Boot</p>
                </div>
            </div>
        </div>
    </div>
)};

const MusicPlayerApp = () => (
   <div className="h-full bg-gradient-to-br from-purple-900 to-black text-white p-6 flex flex-col items-center justify-center">
       <div className="w-32 h-32 bg-gray-800 rounded-lg shadow-2xl mb-6 flex items-center justify-center border border-white/10 relative overflow-hidden group">
           <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-pink-500 opacity-60"></div>
           <Music size={48} className="relative z-10" />
       </div>
       <h2 className="text-xl font-bold mb-1">Focus Flow</h2>
       <p className="text-gray-400 text-sm mb-6">Marketing Beats</p>
       <div className="w-full h-1 bg-gray-700 rounded-full mb-6">
          <div className="w-2/3 h-full bg-green-500 rounded-full"></div>
       </div>
       <div className="flex items-center gap-6">
          <SkipBack size={24} className="cursor-pointer hover:text-green-400" />
          <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform cursor-pointer">
             <Play size={20} fill="currentColor" className="ml-1" />
          </div>
          <SkipForward size={24} className="cursor-pointer hover:text-green-400" />
       </div>
   </div>
);

// ==========================================
// 5. SYSTEM COMPONENTS (Defined BEFORE App)
// ==========================================

const BootScreen = ({ onComplete }) => {
  const [lines, setLines] = useState([]);
  const scrollRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const bootLogs = [
    "[  OK  ] Started Marketing Analytics Daemon.",
    "[  OK  ] Loading Lead Generation Modules...",
    "[  OK  ] Connected to DU Telecom API.",
    "[  OK  ] Verified Google Ads Integration.",
    "[  OK  ] Initializing Meta Business Suite...",
    "[  OK  ] Mounting CRM Database.",
    "[  OK  ] Checking Campaign Performance Stats...",
    "[  OK  ] Optimizing AI Workflows...",
    "[  OK  ] Loading React Portfolio Interface...",
    "[  OK  ] Starting Graphical Interface...",
    "[  OK  ] Welcome, Lekhraj.",
  ];

  useEffect(() => {
    let delay = 0;
    bootLogs.forEach((text, index) => {
      delay += Math.random() * 200 + 50;
      setTimeout(() => {
        setLines(prev => [...prev, text]);
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        if (index === bootLogs.length - 1) {
            const interval = setInterval(() => {
                setProgress(p => {
                    if (p >= 100) {
                        clearInterval(interval);
                        setTimeout(onComplete, 800);
                        return 100;
                    }
                    return p + 2;
                });
            }, 30);
        }
      }, delay);
    });
  }, []);

  return (
    <div className="h-screen w-screen bg-black text-gray-400 font-mono text-sm p-8 overflow-hidden flex flex-col justify-between crt-glow">
      <div className="flex-1 overflow-hidden" ref={scrollRef}>
          {lines.map((line, i) => (
            <div key={i} className="mb-1 break-words">
              {line.includes("[  OK  ]") ? (
                  <span><span className="text-green-500 font-bold">[  OK  ]</span> {line.replace("[  OK  ]", "")}</span>
              ) : line}
            </div>
          ))}
      </div>
      <div className="w-full mt-4">
         <div className="w-full bg-gray-900 h-1 mb-2 rounded-full overflow-hidden">
            <motion.div className="h-full bg-blue-500" style={{ width: `${progress}%` }} />
         </div>
         <div className="flex justify-between text-xs text-gray-500">
             <span>Loading...</span><span>{progress}%</span>
         </div>
      </div>
    </div>
  );
};

const ShutdownSequence = ({ onComplete }) => {
    const [lines, setLines] = useState([]);
    const logs = [
        "[  OK  ] Saving session state for User...",
        "[  OK  ] Stopping User Manager for UID 1000...",
        "[  OK  ] Stopping Graphical Interface...",
        "[  OK  ] Deactivating Swap...",
        "[  OK  ] Unmounting /boot/efi...",
        "[  OK  ] Stopping Network Name Resolution...",
        "[  OK  ] Stopping WPA Supplicant...",
        "[  OK  ] Will now halt.",
        "System halted."
    ];

    useEffect(() => {
        let delay = 0;
        logs.forEach((text, i) => {
            delay += 400;
            setTimeout(() => {
                setLines(p => [...p, text]);
                if (i === logs.length - 1) {
                    setTimeout(onComplete, 1000);
                }
            }, delay);
        });
    }, []);

    return (
        <motion.div 
            initial={{ opacity: 1 }}
            exit={{ 
                scaleY: 0.005, 
                scaleX: 0, 
                opacity: 0, 
                filter: "brightness(2)" 
            }} 
            transition={{ duration: 0.4 }}
            className="h-screen w-screen bg-black text-gray-400 font-mono text-sm p-8 overflow-hidden flex flex-col justify-end"
        >
            {lines.map((l, i) => (
                <div key={i}>
                   {l.includes("[  OK  ]") ? (
                       <span><span className="text-green-500">[  OK  ]</span> {l.replace("[  OK  ]", "")}</span>
                   ) : (
                       <span className="text-white">{l}</span>
                   )}
                </div>
            ))}
        </motion.div>
    );
};

const LoginScreen = ({ onLogin, wallpaper }) => {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [time, setTime] = useState(new Date());

  // Music Player State
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);

  // Fallback if local file fails
  const currentAudioSrc = audioError ? FALLBACK_AUDIO_SRC : AUDIO_SRC;

  const togglePlay = async () => {
      if (!audioRef.current) return;
      
      if (isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
      } else {
          try {
              // Reset audio error state if we are trying to play again, 
              // but only if we haven't permanently failed over yet
              const playPromise = audioRef.current.play();
              if (playPromise !== undefined) {
                  playPromise.then(() => {
                      setIsPlaying(true);
                  }).catch(err => {
                      console.warn("Playback failed, trying fallback...", err);
                      // If local play fails, switch to fallback and try again immediately
                      if (!audioError) {
                          setAudioError(true);
                          // We need to wait for the new src to load effectively
                          // A simple timeout or useEffect on audioError change could handle this,
                          // but for simplicity in this function:
                          setTimeout(() => {
                              if(audioRef.current) {
                                  audioRef.current.play()
                                      .then(() => setIsPlaying(true))
                                      .catch(e => console.error("Fallback failed:", e));
                              }
                          }, 100);
                      }
                  });
              }
          } catch (err) {
              console.error("Audio error:", err);
          }
      }
  };

  const handleTimeUpdate = () => {
      if (audioRef.current) {
          const current = audioRef.current.currentTime;
          const duration = audioRef.current.duration;
          if (duration) setProgress((current / duration) * 100);
      }
  };

  useEffect(() => {
     const t = setInterval(() => setTime(new Date()), 1000);
     return () => clearInterval(t);
  }, []);

  const handleProfileClick = () => {
    const pass = "lekhraj";
    let i = 0;
    const interval = setInterval(() => {
        setPassword(pass.substring(0, i+1));
        i++;
        if (i === pass.length) {
            clearInterval(interval);
            setTimeout(() => handleSubmit(), 500);
        }
    }, 100);
  };

  const handleSubmit = (e) => {
    if(e) e.preventDefault();
    setLoading(true);
    setTimeout(() => {
        if (password === 'lekhraj' || true) { 
            onLogin();
        } else {
            setError(true);
            setLoading(false);
        }
    }, 1000);
  };

  // Typewriter effect for roles
  const [roleText, setRoleText] = useState("");
  const roles = ["Digital Marketing", "Performance Ads", "Automation", "Lead Gen"];
  
  useEffect(() => {
    let currentRoleIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    
    const type = () => {
      const currentRole = roles[currentRoleIndex];
      
      if (isDeleting) {
        setRoleText(currentRole.substring(0, currentCharIndex - 1));
        currentCharIndex--;
      } else {
        setRoleText(currentRole.substring(0, currentCharIndex + 1));
        currentCharIndex++;
      }
      
      if (!isDeleting && currentCharIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(type, 2000);
      } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentRoleIndex = (currentRoleIndex + 1) % roles.length;
        setTimeout(type, 500);
      } else {
        setTimeout(type, isDeleting ? 50 : 150);
      }
    };
    
    const timer = setTimeout(type, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen w-screen bg-cover bg-center flex items-center justify-center font-sans" style={{ backgroundImage: `url(${wallpaper})` }}>
       <div className="absolute inset-0 bg-black/40 backdrop-blur-md"></div>
       
       <div className="z-10 bg-[#111]/90 backdrop-blur-xl border border-white/10 rounded-3xl w-[90%] max-w-[1000px] h-[600px] grid grid-cols-1 md:grid-cols-[250px_1fr_250px] gap-6 p-6 shadow-2xl">
          
          <div className="hidden md:flex flex-col gap-4">
             <div className="bg-[#1f1f1f] rounded-2xl p-4 h-[130px] flex flex-col justify-between">
                <h3 className="text-white font-bold text-xl text-center">Location</h3>
                <div className="flex items-center gap-3">
                   <Globe size={40} className="text-white" />
                   <div>
                      <div className="text-white font-bold">Dubai / Indore</div>
                      <div className="text-gray-400 text-xs flex items-center gap-1"><Wind size={10} /> Active</div>
                   </div>
                </div>
             </div>
             <div className="bg-[#1f1f1f] rounded-2xl p-4 flex-1 flex flex-col items-center justify-center gap-4 text-white">
                 <KaliLogo size={60} className="text-cyan-400" glow />
                 <div className="text-xs font-mono space-y-2 w-full px-2">
                    <div className="flex justify-between"><span className="text-gray-500">USER</span><span>Lekhraj</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">ROLE</span><span>Marketing</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">EXP</span><span>1 Year</span></div>
                 </div>
             </div>
             {/* Music Widget with Visualizer */}
             <div className="bg-[#1f1f1f] rounded-2xl p-3 h-[120px] relative overflow-hidden group">
                 <audio
                     ref={audioRef}
                     src={currentAudioSrc}
                     onTimeUpdate={handleTimeUpdate}
                     onEnded={() => setIsPlaying(false)}
                     onError={() => {
                        if (!audioError) setAudioError(true);
                     }}
                 />

                 <div className="relative z-10 flex flex-col h-full">
                     <div className="flex justify-between items-center mb-2">
                       <span className="text-gray-500 text-[10px] font-bold uppercase tracking-wider">Now Playing</span>
                       <AudioVisualizer isPlaying={isPlaying} />
                     </div>

                     <div className="flex flex-1 items-center px-2 gap-4">
                         <img
                             src={ALBUM_ART_URL}
                             alt="Cover Art"
                             className="w-16 h-16 rounded-md object-cover shadow-lg border border-white/5 flex-shrink-0"
                         />
                         <div className="flex flex-col flex-1 items-center justify-center min-w-0 pt-1">
                             <div className="flex flex-col items-center text-center w-full mb-2">
                                 <span className="text-white text-sm font-bold truncate w-full leading-tight">My Way</span>
                                 <span className="text-gray-400 text-xs truncate w-full">Frank Sinatra</span>
                             </div>

                             <div className="flex items-center gap-4">
                                 <button className="text-gray-400 hover:text-white transition-colors">
                                     <SkipBack size={16} />
                                 </button>
                                 <button
                                     className={`p-1.5 rounded-full ${audioError && !FALLBACK_AUDIO_SRC ? 'bg-red-500/20 text-red-500 cursor-not-allowed' : 'bg-white text-black hover:bg-gray-200'} transition-colors shadow-lg shadow-white/10`}
                                     onClick={togglePlay}
                                     title={isPlaying ? "Pause" : "Play"}
                                 >
                                     {isPlaying ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
                                 </button>
                                 <button className="text-gray-400 hover:text-white transition-colors">
                                     <SkipForward size={16} />
                                 </button>
                             </div>
                         </div>
                     </div>
                 </div>

                 {/* Background Blur */}
                 <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{
                     backgroundImage: `url('${ALBUM_ART_URL}')`,
                     backgroundSize: 'cover',
                     backgroundPosition: 'center',
                     filter: 'blur(20px)'
                 }}></div>
             </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-8">
              <div className="text-center text-white">
                 <div className="text-6xl font-bold tracking-tight">{time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                 <div className="text-xl text-gray-300 mt-2">{time.toLocaleDateString([], {weekday: 'long', month: 'long', day: 'numeric'})}</div>
              </div>

              <div onClick={handleProfileClick} className="relative w-32 h-32 rounded-full p-1 border-2 border-white/20 cursor-pointer group hover:border-blue-500 transition-colors">
                  <div className="w-full h-full rounded-full overflow-hidden bg-gray-800 flex items-center justify-center text-4xl text-white font-bold">
                      LT
                  </div>
              </div>
              
              <div className="h-6 text-blue-400 font-mono text-sm">
                  {roleText}<span className="animate-pulse">_</span>
              </div>

              <div className="w-64">
                 <form onSubmit={handleSubmit} className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock size={16} className="text-gray-500" />
                    </div>
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={error ? "Try 'lekhraj'" : "Enter Password"}
                      className={`w-full bg-[#1f1f1f] text-white rounded-full py-2 pl-10 pr-10 outline-none border ${error ? 'border-red-500' : 'border-white/10 focus:border-blue-500'} transition-colors`}
                    />
                    <button type="submit" className="absolute right-2 top-1.5 p-1 bg-white/10 rounded-full hover:bg-white/20">
                       {loading ? <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <ArrowRight size={14} className="text-white" />}
                    </button>
                 </form>
                 <div className="text-center mt-4 text-xs text-gray-500 animate-pulse cursor-pointer" onClick={handleProfileClick}>Click Profile to Auto-Login</div>
              </div>
          </div>

          <div className="hidden md:flex flex-col gap-4">
             <div className="grid grid-cols-2 gap-3">
                 <StatCircle icon={Cpu} value={25} />
                 <StatCircle icon={Thermometer} value={45} />
                 <StatCircle icon={HardDrive} value={60} />
                 <StatCircle icon={Disc} value={80} />
             </div>
             <div className="bg-[#1f1f1f] rounded-2xl p-4 flex-1 flex flex-col items-center justify-center text-gray-500 gap-2">
                <BellOff size={24} />
                <span className="text-xs font-bold uppercase">No Notifications</span>
             </div>
          </div>
       </div>
    </div>
  );
};

const DockItem = ({ icon: Icon, label, id, isOpen, isFocused, onClick, preview }) => {
    const [hover, setHover] = useState(false);
    
    return (
       <div className="relative group flex justify-center w-full px-1" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <button 
            onClick={onClick}
            className={`relative rounded-full transition-all duration-300 w-10 h-10 flex items-center justify-center border ${isFocused ? 'bg-blue-600/20 border-blue-500/30 shadow-[0_0_15px_rgba(37,99,235,0.2)] text-blue-400' : 'bg-transparent border-transparent hover:bg-white/5 text-gray-400 hover:text-gray-200'}`}
          >
             <Icon size={20} />
             {isFocused && (
                 <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-blue-400">
                     <PacmanIcon size={12} className="fill-blue-400" />
                 </div>
             )}
             {!isFocused && isOpen && (
                 <div className="absolute -bottom-1 w-1 h-1 rounded-full bg-gray-500" />
             )}
          </button>

          <AnimatePresence>
            {hover && (
                <motion.div 
                   initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                   className="fixed left-16 z-50 bg-[#1a1b26] border border-[#414868] rounded-xl shadow-2xl p-3 w-48 pointer-events-none"
                   style={{ marginTop: '-10px' }} 
                >
                    <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/5">
                        <Icon size={14} className="text-blue-400" />
                        <span className="text-xs font-bold text-gray-200">{label}</span>
                    </div>
                    <div className="bg-[#0f0f14] rounded p-2 text-[10px] text-gray-400 min-h-[40px] flex items-center justify-center">
                        {preview}
                    </div>
                </motion.div>
            )}
          </AnimatePresence>
       </div>
    );
};

const SidePanel = ({ onToggleActivities, onShutdown, onLock }) => {
   const { openWindow, windows, focusWindow, focusedWindowId } = useWindowManager();
   const [time, setTime] = useState(new Date());
   const [isWifiOn, setIsWifiOn] = useState(true);
   const [isMuted, setIsMuted] = useState(false);
   const [showBattery, setShowBattery] = useState(false);

   // Media query for responsiveness
   const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

   useEffect(() => {
       const t = setInterval(() => setTime(new Date()), 1000);
       const handleResize = () => setIsMobile(window.innerWidth < 768);
       window.addEventListener('resize', handleResize);
       return () => {
           clearInterval(t);
           window.removeEventListener('resize', handleResize);
       };
   }, []);

   const dockApps = [
     { id: 'terminal', label: 'Terminal', icon: Terminal, component: <TerminalApp />, title: 'lekhraj@kali: ~', preview: '>_ System Access' },
     { id: 'about', label: 'About', icon: User, component: <AboutApp />, title: 'Profile - Lekhraj', preview: 'Bio & Contact' },
     { id: 'skills', label: 'Competencies', icon: Briefcase, component: <SkillsApp />, title: 'Skills & Tools', preview: 'Core Competencies' },
     { id: 'experience', label: 'Experience', icon: Folder, component: <ExperienceApp />, title: 'Work Experience', preview: 'Job History' },
     { id: 'vscode', label: 'VS Code', icon: Code, component: <VSCodeApp />, title: 'Config - Profile', preview: 'Profile.json' },
     { id: 'chrome', label: 'Firefox', icon: Globe, component: <ChromeApp />, title: 'Firefox Browser', preview: 'Web Browser' },
   ];

   return (
      <div className={`fixed z-50 shadow-2xl bg-[#1a1b26]/95 backdrop-blur-md border-[#414868] 
        ${isMobile 
            ? 'bottom-0 left-0 w-full h-16 flex-row items-center justify-between border-t px-4' 
            : 'top-0 left-0 h-full w-14 flex-col items-center pt-6 pb-2 border-r'
        }`}>
          {!isMobile && <div className="mb-4"><KaliLogo size={32} className="text-white" /></div>}
          
          <div className={`flex gap-3 items-center ${isMobile ? 'flex-row' : 'flex-col w-full'}`}>
              {dockApps.map(app => (
                  <DockItem 
                    key={app.id} 
                    {...app} 
                    isOpen={windows.some(w => w.id === app.id)} 
                    isFocused={focusedWindowId === app.id}
                    onClick={() => {
                        // Pass app.icon (component reference) directly, NOT <app.icon /> (JSX Element)
                        openWindow(app.id, app.title, app.component, app.icon);
                        focusWindow(app.id);
                    }}
                  />
              ))}
          </div>

          {!isMobile && (
              <>
                <div className="mt-8 flex flex-col gap-1 items-center group cursor-pointer" onClick={onToggleActivities}>
                    <Monitor size={20} className="text-gray-400 group-hover:text-blue-400" />
                    <div className="text-[9px] text-gray-500 uppercase font-bold writing-mode-vertical rotate-180">Activities</div>
                </div>

                <div className="flex-1"></div>

                <div className="flex flex-col items-center gap-1 mb-6 text-gray-200">
                    <div className="text-lg font-black leading-none">{time.getHours()}</div>
                    <div className="text-lg font-black leading-none">{time.getMinutes().toString().padStart(2,'0')}</div>
                    <div className="text-[8px] font-bold text-gray-500">PM</div>
                </div>

                <div className="mb-2 flex flex-col items-center gap-4 bg-black/20 p-2 rounded-full border border-white/5 relative">
                    <div onClick={() => setIsWifiOn(!isWifiOn)} className="cursor-pointer hover:bg-white/10 rounded-full p-1 transition-colors relative group">
                        {isWifiOn ? <Wifi size={14} className="text-blue-400" /> : <WifiOff size={14} className="text-gray-500" />}
                    </div>
                    
                    <div onClick={() => setIsMuted(!isMuted)} className="cursor-pointer hover:bg-white/10 rounded-full p-1 transition-colors relative group">
                        {isMuted ? <VolumeX size={14} className="text-red-400" /> : <Volume2 size={14} className="text-purple-400" />}
                    </div>

                    <div 
                        onMouseEnter={() => setShowBattery(true)} 
                        onMouseLeave={() => setShowBattery(false)}
                        className="cursor-pointer hover:bg-white/10 rounded-full p-1 transition-colors relative group"
                    >
                        <BatteryCharging size={14} className="text-green-400" />
                        <AnimatePresence>
                            {showBattery && (
                                <motion.div 
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 25 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    className="absolute left-full top-0 bg-black/80 px-2 py-1 rounded text-[10px] text-white whitespace-nowrap"
                                >
                                    100%
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="flex flex-col gap-2 mt-1">
                        <button
                            onClick={onLock}
                            className="group p-2 rounded-full hover:bg-white/5 transition-all shadow-[0_4px_12px_rgba(0,0,0,0.3)] border border-white/5"
                            title="Lock Screen"
                        >
                            <Lock size={18} className="text-yellow-400 group-hover:text-yellow-300 transition-colors" />
                        </button>
                        <button
                            onClick={onShutdown}
                            className="group p-2 rounded-full hover:bg-white/5 transition-all shadow-[0_4px_12px_rgba(0,0,0,0.3)] border border-white/5"
                            title="Power Off"
                        >
                            <Power size={18} className="text-red-400 group-hover:text-red-300 transition-colors" />
                        </button>
                </div>
              </>
          )}

          {/* Mobile Power Menu (Simple) */}
          {isMobile && (
               <div className="flex items-center gap-4">
                    <button onClick={onLock}><Lock size={20} className="text-yellow-400" /></button>
                    <button onClick={onShutdown}><Power size={20} className="text-red-400" /></button>
               </div>
          )}
      </div>
   );
};

const RightPanel = () => {
    const [hover, setHover] = useState(false);
    const [brightness, setBrightness] = useState(80);
    const [volume, setVolume] = useState(60);

    return (
        <div className="fixed top-0 right-0 h-full z-50 flex items-center pointer-events-none hidden md:flex"> {/* Hidden on mobile */}
            {/* Trigger Zone */}
            <div className="absolute right-0 h-full w-4 pointer-events-auto" onMouseEnter={() => setHover(true)} />
            
            <AnimatePresence>
                {hover && (
                    <motion.div 
                      initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      className="bg-[#0f0f14]/90 backdrop-blur-md border-l border-white/10 p-6 rounded-l-3xl shadow-2xl pointer-events-auto mr-0 h-[400px] flex flex-col justify-center gap-6"
                      onMouseLeave={() => setHover(false)}
                    >
                         <div className="flex gap-6">
                            {/* Brightness Slider */}
                            <div className="h-48 w-12 bg-black/40 rounded-full relative overflow-hidden group">
                                <div className="absolute bottom-0 w-full bg-blue-500/80 group-hover:bg-blue-500 transition-colors" style={{ height: `${brightness}%` }} />
                                <input type="range" min="0" max="100" value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="absolute inset-0 opacity-0 cursor-pointer" />
                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none"><Monitor size={16} className="text-white drop-shadow-md" /></div>
                            </div>
                            {/* Volume Slider */}
                            <div className="h-48 w-12 bg-black/40 rounded-full relative overflow-hidden group">
                                <div className="absolute bottom-0 w-full bg-purple-500/80 group-hover:bg-purple-500 transition-colors" style={{ height: `${volume}%` }} />
                                <input type="range" min="0" max="100" value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="absolute inset-0 opacity-0 cursor-pointer" />
                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none"><Volume2 size={16} className="text-white drop-shadow-md" /></div>
                            </div>
                         </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const Window = ({ id, title, icon: Icon, children, onClose, onFocus, isFocused, initialPosition }) => {
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
      const handleResize = () => setIsMobile(window.innerWidth < 768);
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <motion.div 
      initial={isMobile ? { x: 0, y: 0, width: '100%', height: '100%', top: 0, left: 0 } : initialPosition}
      animate={isMaximized || isMobile ? { x: 0, y: 0, width: '100%', height: '100%', top: 0, left: 0, opacity: 1, scale: 1 } : { width: '800px', height: '550px', opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`absolute flex flex-col pointer-events-auto bg-[#1c1d1f] border border-[#333] shadow-2xl overflow-hidden rounded-t-lg
        ${isFocused ? 'z-40 border-blue-500/50 ring-1 ring-blue-500/20' : 'z-20 opacity-90'}
      `}
      style={!isMaximized && !isMobile ? { left: initialPosition.x, top: initialPosition.y } : {}}
      onMouseDown={onFocus}
      drag={!isMaximized && !isMobile}
      dragMomentum={false}
    >
      <div className="bg-[#252525] h-8 flex items-center justify-between px-2 select-none border-b border-black" onDoubleClick={() => setIsMaximized(!isMaximized)}>
        <div className="flex items-center gap-2 text-gray-300 text-xs font-bold pl-2">
          {Icon && <Icon size={14} className="text-blue-400" />} <span>{title}</span>
        </div>
        <div className="flex items-center gap-2 pr-1">
          <button className="p-1 hover:bg-white/10 rounded text-gray-500" onClick={(e) => { e.stopPropagation(); onClose(); /* Minimize logic reuse close for now */ }}><Minus size={12} /></button>
          {!isMobile && <button className="p-1 hover:bg-white/10 rounded text-gray-500" onClick={(e) => { e.stopPropagation(); setIsMaximized(!isMaximized); }}><Square size={10} /></button>}
          <button className="p-1 hover:bg-red-500 hover:text-white rounded text-gray-500 transition-colors group" onClick={(e) => { e.stopPropagation(); onClose(); }}>
            <X size={12} className="group-hover:text-white" />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-hidden relative bg-[#0c0c0c] custom-scrollbar">
        {children}
      </div>
    </motion.div>
  );
};

// ==========================================
// 6. MAIN APP & DESKTOP WINDOWS
// ==========================================

const Desktop = ({ children, wallpaper, onLogOff, onChangeWallpaper }) => {
    const { openWindow } = useWindowManager();
    const [contextMenu, setContextMenu] = useState({ show: false, x: 0, y: 0 });
    const [refreshKey, setRefreshKey] = useState(0);

    const handleContextMenu = (e) => {
        e.preventDefault();
        setContextMenu({ show: true, x: e.clientX, y: e.clientY });
    };

    return (
        <div 
           className="h-screen w-screen relative overflow-hidden bg-cover bg-center select-none"
           style={{ backgroundImage: `url(${wallpaper})` }}
           onContextMenu={handleContextMenu}
           onClick={() => setContextMenu({ ...contextMenu, show: false })}
        >
            <div className="absolute inset-0 bg-black/10 pointer-events-none" />
            
            {/* Desktop Icons Area */}
            <div className="absolute left-4 md:left-20 top-8 flex flex-col gap-6 p-4 z-0">
               {/* Fixed: Pass Component (User), not Element (<User />) */}
               <div onClick={() => openWindow('about', 'About Me', <AboutApp />, User)} className="flex flex-col items-center gap-1 group cursor-pointer w-20 pointer-events-auto">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shadow-lg backdrop-blur-sm group-hover:bg-blue-500/40 transition-colors">
                      <User size={24} className="text-blue-300" />
                  </div>
                  <span className="text-xs text-white bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm shadow text-center">About Me</span>
               </div>
               {/* Fixed: Pass Component (Folder), not Element (<Folder />) */}
               <div onClick={() => openWindow('experience', 'Work Experience', <ExperienceApp />, Folder)} className="flex flex-col items-center gap-1 group cursor-pointer w-20 pointer-events-auto">
                  <div className="w-12 h-12 rounded-xl bg-yellow-500/20 border border-yellow-400/30 flex items-center justify-center shadow-lg backdrop-blur-sm group-hover:bg-yellow-500/40 transition-colors">
                      <Briefcase size={24} className="text-yellow-300" />
                  </div>
                  <span className="text-xs text-white bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm shadow text-center">Experience</span>
               </div>
            </div>

            {/* Windows */}
            <div className="absolute inset-0 z-10 pointer-events-none">
                {/* REMOVED pointer-events-auto from this wrapper to allow clicks through to icons */}
                <div className="w-full h-full relative">
                   {children}
                </div>
            </div>

            {/* Context Menu */}
            {contextMenu.show && (
                <div className="absolute z-50 bg-[#1a1b26]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl py-1 w-56 text-sm text-gray-200" style={{ top: contextMenu.y, left: contextMenu.x }}>
                    <div onClick={() => setRefreshKey(k => k+1)} className="px-3 py-2 hover:bg-white/10 cursor-pointer flex items-center gap-3"><RefreshCw size={14} className="text-blue-400"/> Refresh</div>
                    <div className="h-px bg-white/10 my-1 mx-2" />
                    <div onClick={onChangeWallpaper} className="px-3 py-2 hover:bg-white/10 cursor-pointer flex items-center gap-3"><ImageIcon size={14} className="text-purple-400"/> Change Background</div>
                    <div className="px-3 py-2 hover:bg-white/10 cursor-pointer flex items-center gap-3" onClick={() => openWindow('settings', 'Settings', <SettingsApp />, Settings)}><Settings size={14} className="text-gray-400"/> Settings</div>
                    <div className="h-px bg-white/10 my-1 mx-2" />
                    {/* Fixed: Pass Component (Terminal), not Element (<Terminal />) */}
                    <div onClick={() => openWindow('terminal', 'visitor@kali:~', <TerminalApp/>, Terminal)} className="px-3 py-2 hover:bg-white/10 cursor-pointer flex items-center gap-3"><Terminal size={14} className="text-green-400"/> Open Terminal Here</div>
                </div>
            )}
        </div>
    );
};

const DesktopWindows = () => {
    const { windows, closeWindow, focusWindow, focusedWindowId } = useWindowManager();
    return (
        <AnimatePresence>
        {windows.map((win, index) => (
            <Window
                key={win.id}
                id={win.id}
                title={win.title}
                icon={win.icon}
                onClose={() => closeWindow(win.id)}
                onFocus={() => focusWindow(win.id)}
                isFocused={focusedWindowId === win.id}
                initialPosition={{ x: 100 + (index * 40), y: 80 + (index * 40) }}
            >
                {win.component}
            </Window>
        ))}
        </AnimatePresence>
    );
};

export default function App() {
  const [status, setStatus] = useState('booting');
  const [wallpaperIndex, setWallpaperIndex] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const cycleWallpaper = () => {
      setWallpaperIndex(prev => (prev + 1) % WALLPAPERS.length);
  };
  
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
    <WindowManagerProvider>
      <AnimatePresence mode="wait">
        {status === 'booting' && <BootScreen key="boot" onComplete={() => setStatus('login')} />}
        
        {status === 'login' && <LoginScreen key="login" onLogin={() => setStatus('desktop')} wallpaper={WALLPAPERS[wallpaperIndex]} />}
        
        {status === 'desktop' && (
          <motion.div 
            key="desktop" 
            initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }} 
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} 
            exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="h-full w-full"
          >
              <Desktop 
                wallpaper={WALLPAPERS[wallpaperIndex]} 
                onLogOff={() => setStatus('login')} 
                onChangeWallpaper={cycleWallpaper}
              >
                  <DesktopWindows />
              </Desktop>
              <SidePanel 
                 onToggleActivities={() => {}} 
                 onShutdown={() => setStatus('shutdown')}
                 onLock={() => setStatus('login')}
              />
              <RightPanel />
          </motion.div>
        )}

        {status === 'shutdown' && (
          <ShutdownSequence key="shutdown" onComplete={() => setStatus('booting')} />
        )}
      </AnimatePresence>
    </WindowManagerProvider>
    </ThemeContext.Provider>
  );
}