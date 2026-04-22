import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { InvoiceProvider } from './context/InvoiceContext'
import { ThemeProvider } from './context/ThemeContext'
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle'
import { InvoiceListPage } from './pages/InvoiceListPage'
import { InvoiceDetailPage } from './pages/InvoiceDetailPage'
import { initDB } from './db/indexedDB'
import './App.css'

function App() {
  useEffect(() => {
    // Initialize IndexedDB on app load
    initDB().catch((err) => console.error('Failed to initialize database:', err))
  }, [])

  return (
    <ThemeProvider>
      <InvoiceProvider>
        <Router>
          <div className="app">
            <header className="app-header">
              <div className="header-content">
                <h1>📋 CrYpT Invoice App</h1>
                <ThemeToggle />
              </div>
            </header>

            <main className="app-main">
              <Routes>
                <Route path="/" element={<InvoiceListPage />} />
                <Route path="/invoice/:id" element={<InvoiceDetailPage />} />
              </Routes>
            </main>

            <footer className="app-footer">
              <p>&copy; 2024 CrYpT Invoice App. All rights reserved.</p>
            </footer>
          </div>
        </Router>
      </InvoiceProvider>
    </ThemeProvider>
  )

}

export default App
