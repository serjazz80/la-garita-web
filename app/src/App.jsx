import { motion } from 'framer-motion'

export default function App() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: '#0B0B0F',
        color: '#fff',
        fontFamily: 'Outfit, sans-serif',
      }}
    >
      <div>
        <h1>La Garita</h1>
        <p>Framer Motion is installed and working.</p>
      </div>
    </motion.main>
  )
}
