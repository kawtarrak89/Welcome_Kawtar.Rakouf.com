import { HeadContent, Outlet, Scripts, createRootRoute, Link } from '@tanstack/react-router'


import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'My Portfolio',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link to="/" className="font-bold text-gray-900 text-lg hover:text-gray-700 transition-colors">
              My Portfolio
            </Link>
            <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
              <Link to="/projects" className="hover:text-gray-900 transition-colors">Projects</Link>
              <Link to="/resume" className="hover:text-gray-900 transition-colors">Resume</Link>
              <Link to="/contact" className="hover:text-gray-900 transition-colors">Contact</Link>
            </nav>
          </div>
        </header>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
