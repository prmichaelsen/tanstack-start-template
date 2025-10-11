import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { FileCode, Boxes, Globe } from 'lucide-react'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return (
    <div className="min-h-screen bg-gray-950 text-white py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
          About This Template
        </h1>
        <p className="text-xl text-gray-400 text-center mb-12">
          A production-ready starting point for modern web applications
        </p>

        {/* Features */}
        <div className="space-y-8 mb-12">
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <FileCode className="w-8 h-8 text-purple-400 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-semibold mb-3">File-Based Routing</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  TanStack Router provides type-safe, file-based routing with automatic code splitting.
                  Create a new file in <code className="text-purple-300 bg-black/50 px-2 py-1 rounded">src/routes/</code> and
                  it becomes a route automatically.
                </p>
                <div className="bg-black/50 p-4 rounded-lg">
                  <code className="text-sm text-gray-300">
                    src/routes/about.tsx → /about<br />
                    src/routes/blog.posts.tsx → /blog/posts
                  </code>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <Boxes className="w-8 h-8 text-purple-400 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-semibold mb-3">Server Functions</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Write server-side logic with <code className="text-purple-300 bg-black/50 px-2 py-1 rounded">createServerFn()</code>.
                  Perfect for API calls, database queries, and any Node.js operations.
                </p>
                <div className="bg-black/50 p-4 rounded-lg">
                  <code className="text-sm text-gray-300">
                    const getData = createServerFn(&#123; method: 'GET' &#125;)<br />
                    &nbsp;&nbsp;.handler(async () =&gt; &#123; /* server code */ &#125;)
                  </code>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <Globe className="w-8 h-8 text-purple-400 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-semibold mb-3">Edge Deployment</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Deploy to Cloudflare Workers with a single command. Your app runs at the edge,
                  close to your users for maximum performance.
                </p>
                <div className="bg-black/50 p-4 rounded-lg">
                  <code className="text-sm text-gray-300">
                    npm run build && wrangler deploy
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Link
            to="/"
            className="inline-block px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-purple-600/30"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}