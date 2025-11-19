import {useEffect, useRef, useState} from 'react'

export default function Game() {
  const [score, setScore] = useState(0)
  const [running, setRunning] = useState(true)
  const containerRef = useRef(null)

  useEffect(()=>{
    if(!running) return
    let anim = null
    const container = containerRef.current
    const spawn = () => {
      const el = document.createElement('div')
      el.className = 'star'
      el.style.left = Math.random()*90 + '%'
      el.style.top = '-40px'
      el.addEventListener('click', ()=>{
        setScore(s=>s+1)
        el.remove()
      })
      container.appendChild(el)
      // remove after 6s
      setTimeout(()=>el.remove(), 6000)
    }
    const interval = setInterval(spawn, 700)
    return ()=>{
      clearInterval(interval)
      if(anim) cancelAnimationFrame(anim)
    }
  },[running])

  return (
    <main style={{fontFamily:'Inter, Arial, sans-serif', padding:20}}>
      <h1>Mini Game — Catch the Stars</h1>
      <p>Click the falling stars to score points. Try to get as many as you can!</p>
      <div style={{display:'flex',gap:12,alignItems:'center'}}>
        <button onClick={()=>{setScore(0); setRunning(true)}}>Restart</button>
        <button onClick={()=>setRunning(r=>!r)}>{running? 'Pause':'Resume'}</button>
        <div style={{fontWeight:700}}>Score: {score}</div>
      </div>

      <div ref={containerRef} className="game-area" style={{
        marginTop:16,
        width:'100%',
        height:400,
        border:'1px solid #ddd',
        borderRadius:8,
        position:'relative',
        overflow:'hidden',
        background: 'linear-gradient(180deg,#08122b,#05203b)'
      }}>
      </div>

      <style jsx>{`
        .star{ position:absolute; width:36px; height:36px; background:radial-gradient(circle at 30% 30%, #fff, #ffd700 40%, #ff8 70%); border-radius:50%; box-shadow:0 6px 18px rgba(0,0,0,0.4); transform:translateY(0); animation:fall 6s linear forwards; cursor:pointer}
        @keyframes fall{ to { transform: translateY(500px) }}
      `}</style>
    </main>
  )
}
