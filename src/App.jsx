import { useState, useEffect, useRef } from 'react'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Gallery from './components/Gallery'
import Message from './components/Message'
import FloatingHearts from './components/FloatingHearts'

function App() {
  return (
    <div className="app">
      <FloatingHearts />
      <Hero />
      <FadeInSection>
        <Countdown />
      </FadeInSection>
      <FadeInSection>
        <Gallery />
      </FadeInSection>
      <FadeInSection>
        <Message />
      </FadeInSection>
      <footer className="footer">
        <div className="footer-heart">💕</div>
        <p className="footer-text">รักน้องแมวน้อยที่สุดเลย</p>
        <p className="footer-sub">ทำด้วย ❤️ เพื่อหนูคนเดียว</p>
      </footer>
    </div>
  )
}

function FadeInSection({ children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`fade-in-section ${visible ? 'visible' : ''}`}
    >
      {children}
    </div>
  )
}

export default App
