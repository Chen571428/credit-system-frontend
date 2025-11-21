import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import AppRouter from './router'
import './App.css'

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AppRouter />
      <Toaster position="top-center" richColors />
    </ThemeProvider>
  )
}

export default App
