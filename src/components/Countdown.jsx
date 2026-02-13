import { useState, useEffect } from 'react'

// วันที่เริ่มคบกัน: 14 กุมภาพันธ์ 2568 (2025 CE)
const START_DATE = new Date(2025, 1, 14, 0, 0, 0) // month is 0-indexed

function calculateTimeTogether() {
    const now = new Date()
    const diff = now - START_DATE

    const totalSeconds = Math.floor(diff / 1000)
    const totalMinutes = Math.floor(totalSeconds / 60)
    const totalHours = Math.floor(totalMinutes / 60)
    const totalDays = Math.floor(totalHours / 24)

    const years = Math.floor(totalDays / 365)
    const months = Math.floor((totalDays % 365) / 30)
    const days = totalDays % 30
    const hours = totalHours % 24
    const minutes = totalMinutes % 60
    const seconds = totalSeconds % 60

    return { years, months, days, hours, minutes, seconds, totalDays, totalHours }
}

export default function Countdown() {
    const [time, setTime] = useState(calculateTimeTogether())

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(calculateTimeTogether())
        }, 1000)
        return () => clearInterval(interval)
    }, [])

    return (
        <section className="section countdown-section">
            <h2 className="section-title">⏰ เวลาที่เราอยู่ด้วยกัน</h2>
            <p className="section-subtitle">ทุกวินาทีมีค่า เพราะมีเธออยู่ข้างกัน</p>

            <div className="countdown-grid">
                <CountdownCard value={time.years} label="ปี" />
                <CountdownCard value={time.months} label="เดือน" />
                <CountdownCard value={time.days} label="วัน" />
                <CountdownCard value={time.hours} label="ชั่วโมง" />
            </div>

            <div className="countdown-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                <CountdownCard value={time.minutes} label="นาที" />
                <CountdownCard value={time.seconds} label="วินาที" />
            </div>

            <div className="countdown-total" style={{ marginTop: '16px' }}>
                <p className="countdown-total-label">รวมทั้งหมด</p>
                <p className="countdown-total-value">
                    💕 {time.totalDays.toLocaleString()} วัน ({time.totalHours.toLocaleString()} ชั่วโมง)
                </p>
            </div>
        </section>
    )
}

function CountdownCard({ value, label }) {
    return (
        <div className="countdown-card">
            <div className="countdown-number">{String(value).padStart(2, '0')}</div>
            <div className="countdown-label">{label}</div>
        </div>
    )
}
