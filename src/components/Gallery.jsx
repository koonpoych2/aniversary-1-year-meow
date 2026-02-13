import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'

// รูปภาพจริงจาก public/photos/
// ⭐ แก้ caption ได้ตามใจเลยนะ!
const photos = [
    {
        id: 1,
        src: '/photos/04d7fee2-2efa-44b6-9401-9236ff28ccce.jpg',
        caption: 'ช่วงเวลาดีๆ ของเรา 💕',
    },
    {
        id: 2,
        src: '/photos/32aea7f4-90a5-4e1c-a913-f6aef25622fa.jpg',
        caption: 'ยิ้มให้กัน 😊',
    },
    {
        id: 3,
        src: '/photos/7926445d-750e-4ad0-a3c2-ba98401325d4.jpg',
        caption: 'อยู่ด้วยกันตลอด 🥰',
    },
    {
        id: 4,
        src: '/photos/8aca018f-e964-40a4-b26a-694459a0a16d.jpg',
        caption: 'วันสนุกๆ 🎉',
    },
    {
        id: 5,
        src: '/photos/997f875d-0f63-48b9-860f-0f227c5b6bdd.jpg',
        caption: 'วันแรกที่เจอกัน 💗',
    },
    {
        id: 6,
        src: '/photos/9df6070d-1234-4bd4-b677-74b338b3f82e.jpg',
        caption: 'เราสองคน ✨',
    },
    {
        id: 7,
        src: '/photos/c3187930-f75e-4da1-9f7a-bcd6ee9ed8eb.jpg',
        caption: 'ทุกวันมีหนู 🌸',
    },
    {
        id: 8,
        src: '/photos/c3f49717-d9df-4a51-b288-4f26c24284cb.jpg',
        caption: 'หมาแก่กะแมวเด็ก 💜',
    },
    {
        id: 9,
        src: '/photos/da530833-bce5-45ae-81ec-08ac863162c2.jpg',
        caption: 'รักนะ ❤️',
    },
    {
        id: 10,
        src: '/photos/e2ef8d4b-9ca8-4e30-95cc-0198ed1bd6b7.jpg',
        caption: 'น่ารักที่สุด 🐱',
    },
    {
        id: 11,
        src: '/photos/e879ee62-8731-4d0a-8dcf-3c9ee7af26c1.jpg',
        caption: 'มีความสุขด้วยกัน 😍',
    },
    {
        id: 12,
        src: '/photos/f808ae3a-26e7-473c-ab68-5548ca6d2466.jpg',
        caption: 'เป็นแมวที่ชอบกิน Fuku matcha 💌',
    },
    {
        id: 13,
        src: '/photos/school.jpg',
        caption: 'วันโลกเอียง 📚',
    },
    {
        id: 14,
        src: '/photos/zoo.jpg',
        caption: 'เที่ยวสวนสัตว์ 🦁',
    },
]

export default function Gallery() {
    const [lightbox, setLightbox] = useState(null)

    // ล็อค scroll เมื่อเปิด lightbox
    useEffect(() => {
        if (lightbox) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => { document.body.style.overflow = '' }
    }, [lightbox])

    return (
        <section className="section gallery-section">
            <h2 className="section-title">📸 ความทรงจำของเรา</h2>
            <p className="section-subtitle">ทุกช่วงเวลาที่มีเธอ คือช่วงเวลาที่ดีที่สุด</p>

            <div className="gallery-grid">
                {photos.map((photo) => (
                    <div
                        key={photo.id}
                        className="gallery-item"
                        onClick={() => setLightbox(photo)}
                    >
                        <img src={photo.src} alt={photo.caption} loading="lazy" />
                        <div className="gallery-item-overlay">
                            <p className="gallery-item-caption">{photo.caption}</p>
                        </div>
                    </div>
                ))}
            </div>

            {lightbox && createPortal(
                <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
                    <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
                    <img src={lightbox.src} alt={lightbox.caption} />
                </div>,
                document.body
            )}
        </section>
    )
}
