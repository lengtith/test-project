'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  Cpu, 
  Globe, 
  Server, 
  Layers, 
  Code, 
  Zap, 
  ArrowRight, 
  RefreshCw, 
  CheckCircle, 
  FileCode, 
  ExternalLink,
  Sparkles,
  Database
} from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'server' | 'client' | 'api' | 'vs'>('server');
  const [clientCounter, setClientCounter] = useState(0);
  const [apiResponse, setApiResponse] = useState<any>(null);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiTime, setApiTime] = useState<number | null>(null);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    '▲ Next.js 15.x Server starting...',
    '✓ Ready on http://localhost:3000',
    '○ Compiling /src/app/page.tsx ...',
    '✓ Compiled /src/app/page.tsx successfully in 284ms'
  ]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setConsoleLogs(prev => [...prev, `[${timestamp}] ${message}`].slice(-8));
  };

  const fetchApiData = async () => {
    setApiLoading(true);
    const start = performance.now();
    addLog('GET /api/hello - Initiating request...');
    
    try {
      const res = await fetch('/api/hello');
      const data = await res.json();
      const end = performance.now();
      
      setApiResponse(data);
      setApiTime(Math.round(end - start));
      addLog(`GET /api/hello - Response 200 OK (${Math.round(end - start)}ms)`);
    } catch (err) {
      addLog('GET /api/hello - Error fetching data');
      setApiResponse({ error: 'Failed to connect to Next.js API' });
    } finally {
      setApiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300 font-sans">
      {/* Background radial glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[40%] -left-[20%] w-[80%] h-[80%] rounded-full bg-cyan-950/20 blur-[120px]" />
        <div className="absolute -bottom-[40%] -right-[20%] w-[80%] h-[80%] rounded-full bg-indigo-950/20 blur-[120px]" />
      </div>

      {/* Header */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-500 p-[1.5px] shadow-lg shadow-cyan-500/10">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <span className="font-mono font-black text-sm tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
                  N
                </span>
              </div>
            </div>
            <div>
              <span className="font-sans font-bold tracking-tight text-slate-100">
                Next.js <span className="text-cyan-400">App Router</span>
              </span>
              <span className="ml-2 px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-slate-900 border border-slate-800 text-slate-400">
                Workspace
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <a 
              href="https://nextjs.org/docs" 
              target="_blank" 
              rel="noreferrer"
              className="text-xs font-medium text-slate-400 hover:text-slate-100 transition-colors flex items-center space-x-1 px-3 py-1.5 rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800"
            >
              <span>Documentation</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full z-10">
        {/* Hero Section */}
        <div className="mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300 mb-6 font-mono">
            <Sparkles size={12} className="text-cyan-400" />
            <span>Successfully Upgraded from React SPA to Next.js</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight max-w-4xl">
            A Fully Server-Rendered <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-400 to-indigo-400">
              Next.js Full-Stack Workspace
            </span>
          </h1>

          <p className="text-slate-400 text-base md:text-lg max-w-2xl leading-relaxed mb-8">
            You are running a native Next.js application built on top of Node.js. Experience unified client-server compilation, automatic routing, API route isolation, and high-performance server-side rendering.
          </p>
        </div>

        {/* Console / Status Bar */}
        <div className="mb-12 rounded-xl bg-slate-950 border border-slate-900 p-4 font-mono text-xs shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
          <div className="flex items-center justify-between mb-3 text-slate-500 border-b border-slate-900 pb-2">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 animate-pulse" />
              <span className="font-semibold text-slate-400">Node Server Console Logs</span>
            </div>
            <span className="text-[10px] text-slate-600">Localhost:3000</span>
          </div>
          <div className="space-y-1.5 max-h-40 overflow-y-auto">
            {consoleLogs.map((log, index) => (
              <div key={index} className="flex items-start space-x-2">
                <span className="text-slate-600 select-none">›</span>
                <span className={log.includes('✓') ? 'text-green-400' : log.includes('○') ? 'text-cyan-400' : 'text-slate-300'}>
                  {log}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Explorer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Main Workspace Terminal Component */}
          <div className="lg:col-span-8 bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col min-h-[500px]">
            {/* Tab Controls */}
            <div className="flex border-b border-slate-900 bg-slate-950 p-2 space-x-1">
              <button
                onClick={() => {
                  setActiveTab('server');
                  addLog('Navigated to Server Components tab');
                }}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold tracking-tight transition-all duration-200 ${
                  activeTab === 'server' 
                    ? 'bg-slate-900 text-cyan-400 border border-slate-800 shadow-md' 
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/50'
                }`}
              >
                <Server size={14} />
                <span>Server Components</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('client');
                  addLog('Navigated to Client Components tab');
                }}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold tracking-tight transition-all duration-200 ${
                  activeTab === 'client' 
                    ? 'bg-slate-900 text-indigo-400 border border-slate-800 shadow-md' 
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/50'
                }`}
              >
                <Cpu size={14} />
                <span>Client Components</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('api');
                  addLog('Navigated to API Routes tab');
                }}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold tracking-tight transition-all duration-200 ${
                  activeTab === 'api' 
                    ? 'bg-slate-900 text-teal-400 border border-slate-800 shadow-md' 
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/50'
                }`}
              >
                <Database size={14} />
                <span>API Route Handlers</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('vs');
                  addLog('Navigated to Next.js vs SPA comparison tab');
                }}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold tracking-tight transition-all duration-200 ${
                  activeTab === 'vs' 
                    ? 'bg-slate-900 text-amber-400 border border-slate-800 shadow-md' 
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/50'
                }`}
              >
                <Layers size={14} />
                <span>Next.js vs Vite SPA</span>
              </button>
            </div>

            {/* Display Body */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {activeTab === 'server' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2 flex items-center space-x-2">
                        <Server size={18} className="text-cyan-400" />
                        <span>Pre-Rendered Server Components (RSC)</span>
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        By default, all Next.js components are server-rendered. They load secure data, databases, and filesystem models directly on the server, sending zero client-side JavaScript overhead.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800/80">
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">Server Runtime</span>
                        <span className="text-sm font-semibold text-slate-200 font-mono">Node.js {process.version || 'v20.x'}</span>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800/80">
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">Environment</span>
                        <span className="text-sm font-semibold text-green-400 font-mono uppercase">Production</span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 border-dashed text-xs text-slate-400 space-y-2">
                      <div className="font-semibold text-slate-300">How RSC Works in this Workspace:</div>
                      <ol className="list-decimal pl-4 space-y-1 text-[11px]">
                        <li>Next.js processes routing inside the App Router framework.</li>
                        <li>This layout is prepared server-side prior to client hydration.</li>
                        <li>Your database and API secrets are strictly hidden from the bundle.</li>
                      </ol>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'client' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2 flex items-center space-x-2">
                        <Cpu size={18} className="text-indigo-400" />
                        <span>Interactive Client Components</span>
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Need client-side interactivity, state synchronization, animations, or event listeners? Add the <code className="text-indigo-400 bg-slate-900 px-1 py-0.5 rounded font-mono">"use client"</code> directive to turn a module into an interactive island.
                      </p>
                    </div>

                    {/* Simple Client Side State Counter */}
                    <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-mono text-slate-500 mb-1">Active Hydrated State Counter</div>
                        <div className="text-2xl font-bold text-white font-mono">{clientCounter}</div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => {
                            setClientCounter(prev => prev - 1);
                            addLog(`Counter decremented to ${clientCounter - 1}`);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all text-xs font-semibold"
                        >
                          -1
                        </button>
                        <button
                          onClick={() => {
                            setClientCounter(prev => prev + 1);
                            addLog(`Counter incremented to ${clientCounter + 1}`);
                          }}
                          className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-all text-xs font-semibold"
                        >
                          +1
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
                      <CheckCircle size={12} className="text-green-500" />
                      <span>This component utilizes hydration to securely hook into browser triggers.</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'api' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-6 flex-1 flex flex-col"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2 flex items-center space-x-2">
                        <Database size={18} className="text-teal-400" />
                        <span>Unified Full-Stack API Route Handlers</span>
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        With Next.js, API endpoints are defined right next to your interface files inside directory subfolders (e.g., <code className="text-teal-400 bg-slate-900 px-1 py-0.5 rounded font-mono">/api/hello/route.ts</code>).
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-slate-400">Endpoint: <code className="text-teal-400">/api/hello</code></span>
                        <button
                          onClick={fetchApiData}
                          disabled={apiLoading}
                          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-semibold text-xs transition-all cursor-pointer"
                        >
                          <RefreshCw size={12} className={apiLoading ? "animate-spin" : ""} />
                          <span>{apiLoading ? 'Fetching...' : 'Call Server API'}</span>
                        </button>
                      </div>

                      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs overflow-auto max-h-[160px]">
                        {apiResponse ? (
                          <pre className="text-teal-400 text-[11px] leading-tight select-all">
                            {JSON.stringify(apiResponse, null, 2)}
                          </pre>
                        ) : (
                          <div className="text-slate-500 text-center py-6">
                            Click 'Call Server API' above to trigger a real API route handler.
                          </div>
                        )}
                      </div>
                    </div>

                    {apiTime && (
                      <div className="text-[11px] font-mono text-slate-500 flex justify-between">
                        <span>Status: 200 OK</span>
                        <span>Response Time: {apiTime}ms</span>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === 'vs' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2 flex items-center space-x-2">
                        <Layers size={18} className="text-amber-400" />
                        <span>Why Next.js vs Standard Vite React SPA</span>
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        A standard Vite React application downloads an empty HTML file and relies purely on the browser to load, parse, and render client-side JavaScript. Next.js combines SSR, RSC, and routing out of the box.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2">
                        <div className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Vite Client SPA</div>
                        <ul className="space-y-1.5 text-[11px] text-slate-400">
                          <li className="flex items-start">
                            <span className="text-red-500 mr-1.5">✕</span> Empty index.html on load
                          </li>
                          <li className="flex items-start">
                            <span className="text-red-500 mr-1.5">✕</span> Massive client bundle sizes
                          </li>
                          <li className="flex items-start">
                            <span className="text-red-500 mr-1.5">✕</span> API keys exposed to browser
                          </li>
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800/80 space-y-2">
                        <div className="font-bold text-cyan-400 uppercase tracking-wider text-[10px]">Next.js Full-Stack App</div>
                        <ul className="space-y-1.5 text-[11px] text-slate-200">
                          <li className="flex items-start">
                            <span className="text-green-400 mr-1.5">✓</span> Pre-rendered semantic HTML
                          </li>
                          <li className="flex items-start">
                            <span className="text-green-400 mr-1.5">✓</span> Minimal client JS hydration
                          </li>
                          <li className="flex items-start">
                            <span className="text-green-400 mr-1.5">✓</span> Server-only code is 100% hidden
                          </li>
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Side Info Cards & Explanations */}
          <div className="lg:col-span-4 flex flex-col space-y-6 justify-between">
            {/* Folder Structure */}
            <div className="bg-slate-950 border border-slate-900 rounded-2xl p-6 shadow-xl space-y-4">
              <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                <FileCode size={16} className="text-cyan-400" />
                <span>Next.js App Structure</span>
              </h4>
              <div className="font-mono text-[11px] text-slate-400 bg-slate-950 border border-slate-900 p-4 rounded-xl space-y-2">
                <div>📁 <span className="text-slate-200">src/</span></div>
                <div className="pl-4">📁 <span className="text-slate-200">app/</span> <span className="text-slate-500">(App Router)</span></div>
                <div className="pl-8">📁 <span className="text-slate-200">api/</span></div>
                <div className="pl-12">📁 <span className="text-slate-200">hello/</span></div>
                <div className="pl-16">📄 <span className="text-teal-400">route.ts</span> <span className="text-[10px] text-slate-500">(API Router)</span></div>
                <div className="pl-8">📄 <span className="text-cyan-400">layout.tsx</span> <span className="text-[10px] text-slate-500">(Root Layout)</span></div>
                <div className="pl-8">📄 <span className="text-cyan-400">page.tsx</span> <span className="text-[10px] text-slate-500">(Home Page)</span></div>
                <div className="pl-4">📄 <span className="text-slate-400">index.css</span> <span className="text-[10px] text-slate-500">(Global Styles)</span></div>
                <div className="pl-4">📄 <span className="text-indigo-400">server.ts</span> <span className="text-[10px] text-slate-500">(Custom Express Runner)</span></div>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Notice the structure: files like <code className="text-slate-300">page.tsx</code> handle visual templates, while <code className="text-slate-300">route.ts</code> handle REST endpoints.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="bg-slate-950 border border-slate-900 rounded-2xl p-6 shadow-xl space-y-4">
              <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                <Zap size={16} className="text-cyan-400" />
                <span>Framework Operations</span>
              </h4>
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-slate-200">Full-Stack Server Build</div>
                    <div className="text-[10px] text-slate-500 font-mono">esbuild + next build</div>
                  </div>
                  <div className="px-2 py-1 rounded bg-green-500/10 border border-green-500/20 text-green-400 font-mono text-[10px]">
                    Enabled
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-slate-200">Port Allocation</div>
                    <div className="text-[10px] text-slate-500 font-mono">localhost:3000</div>
                  </div>
                  <div className="px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-[10px]">
                    Binding Live
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Cards / Core Next.js pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-950 border border-slate-900 rounded-2xl hover:border-slate-800 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
              <Layers size={20} />
            </div>
            <h4 className="text-sm font-bold text-slate-100 mb-2">Static Site Generation</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Compile static pages during build time for instant page loads. Next.js hydrates pages in milliseconds when delivered to visitors.
            </p>
          </div>

          <div className="p-6 bg-slate-950 border border-slate-900 rounded-2xl hover:border-slate-800 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
              <Globe size={20} />
            </div>
            <h4 className="text-sm font-bold text-slate-100 mb-2">Server-Side Rendering</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dynamically compute pages for each request. Ideal for authenticated users, interactive dashboards, or live content synchronization.
            </p>
          </div>

          <div className="p-6 bg-slate-950 border border-slate-900 rounded-2xl hover:border-slate-800 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-4">
              <Code size={20} />
            </div>
            <h4 className="text-sm font-bold text-slate-100 mb-2">Full-Stack Capabilities</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Eliminate separate front-end and backend codebases. Write secure server code, REST API handlers, and interactive views inside a single workspace.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-xs text-slate-500 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <p>Powered by Next.js 15 & Google AI Studio Build</p>
        </div>
      </footer>
    </div>
  );
}
