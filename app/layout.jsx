import './globals.css'

export const metadata = {
  title: 'Syntra Financial Planner',
  description: 'Projected costs and revenue for Syntra Startup',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}