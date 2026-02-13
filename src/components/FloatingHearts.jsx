import { useMemo } from 'react'

const hearts = ['💗', '💕', '💖', '💘', '💝', '✨', '🌸', '💜']

export default function FloatingHearts() {
    const items = useMemo(() => {
        return Array.from({ length: 20 }, (_, i) => ({
            id: i,
            emoji: hearts[i % hearts.length],
            left: Math.random() * 100,
            duration: 8 + Math.random() * 12,
            delay: Math.random() * 15,
            size: 0.8 + Math.random() * 1.2,
        }))
    }, [])

    return (
        <div className="floating-hearts">
            {items.map((h) => (
                <span
                    key={h.id}
                    className="heart"
                    style={{
                        left: `${h.left}%`,
                        fontSize: `${h.size}rem`,
                        '--duration': `${h.duration}s`,
                        '--delay': `${h.delay}s`,
                    }}
                >
                    {h.emoji}
                </span>
            ))}
        </div>
    )
}
