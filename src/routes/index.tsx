import { createFileRoute } from '@tanstack/react-router'
import { Zap, Code, Rocket } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
      {/* Hero Section */}
      <section className="relative py-20 px-6 text-center overflow-hidden min-h-[70vh] flex items-center justify-center">
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            TanStack Start Template
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 font-light">
            Production-ready full-stack React with SSR, edge deployment, and modern tooling
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://tanstack.com/start"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-purple-600/30"
            >
              Documentation
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-lg transition-colors border border-gray-700"
            >
              View on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          What's Included
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8 hover:border-purple-500/50 transition-all">
            <Zap className="w-12 h-12 text-purple-400 mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Modern Stack</h3>
            <p className="text-gray-400 leading-relaxed">
              React 19, Vite 7, TanStack Start, and Tailwind CSS v4 for the latest features and best performance.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8 hover:border-purple-500/50 transition-all">
            <Code className="w-12 h-12 text-purple-400 mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Type Safety</h3>
            <p className="text-gray-400 leading-relaxed">
              Full TypeScript with auto-generated route types, strict mode, and path aliases for maximum safety.
            </p>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8 hover:border-purple-500/50 transition-all">
            <Rocket className="w-12 h-12 text-purple-400 mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Edge Ready</h3>
            <p className="text-gray-400 leading-relaxed">
              Cloudflare Workers deployment configured out of the box with Nitro V2 for global edge performance.
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Tech Stack</h2>
        <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-purple-400 mb-1">React 19</div>
              <div className="text-sm text-gray-500">UI Framework</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400 mb-1">Vite 7</div>
              <div className="text-sm text-gray-500">Build Tool</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400 mb-1">TanStack</div>
              <div className="text-sm text-gray-500">Start & Router</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400 mb-1">Tailwind</div>
              <div className="text-sm text-gray-500">CSS v4</div>
            </div>
          </div>
        </div>
      </section>

      {/* Getting Started */}
      <section className="py-16 px-6 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Quick Start</h2>
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-8">
          <div className="space-y-4">
            <div>
              <div className="text-sm text-gray-400 mb-2">Install dependencies:</div>
              <code className="block bg-black/50 p-4 rounded-lg text-purple-300 font-mono text-sm">
                npm install
              </code>
            </div>
            <div>
              <div className="text-sm text-gray-400 mb-2">Start development server:</div>
              <code className="block bg-black/50 p-4 rounded-lg text-purple-300 font-mono text-sm">
                npm run dev
              </code>
            </div>
            <div>
              <div className="text-sm text-gray-400 mb-2">Build for production:</div>
              <code className="block bg-black/50 p-4 rounded-lg text-purple-300 font-mono text-sm">
                npm run build
              </code>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}