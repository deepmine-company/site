import './globals.css'

export const metadata = {
  title: 'DeepMine - Advanced AI-Powered Mining Solutions',
  description: 'Leveraging cutting-edge artificial intelligence to extract rare earth minerals from unprecedented depths in Greenland.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="nav">
          <div className="nav-container">
            <div className="nav-logo">
              <img src="/logo.png" alt="DeepMine" />
              <span>DeepMine</span>
            </div>
            <div className="nav-links">
              <a href="/">Home</a>
              <a href="/team">Team</a>
            </div>
          </div>
        </nav>
        {children}
        <footer className="footer">
          <div className="footer-container">
            <p>&copy; 2024 DeepMine Technologies. All rights reserved.</p>
            <p className="footer-tagline">How deep is your mine?</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
