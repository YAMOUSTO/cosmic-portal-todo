import { useEffect, useRef, useState } from 'react';

// Magnetic Portal Button with particle explosion effect
export function PortalButton({ onClick, children }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = buttonRef.current.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const createParticleBurst = () => {
      const particles = [];
      const count = 20;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 / count) * i + Math.random() * 0.5;
        const speed = 2 + Math.random() * 3;
        particles.push({
          x: canvas.width / 2,
          y: canvas.height / 2,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 2 + Math.random() * 3,
          hue: Math.random() > 0.5 ? 240 : 280, // Cyan or purple
          alpha: 1,
          life: 1
        });
      }
      particlesRef.current = particles;
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      let hasLiveParticles = false;
      particlesRef.current.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life -= 0.02;
        p.alpha = p.life;

        if (p.life > 0) {
          hasLiveParticles = true;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * p.life, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.alpha})`;
          ctx.fill();
        }
      });

      if (hasLiveParticles || isPressed) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    if (isPressed) {
      createParticleBurst();
      animate();
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPressed]);

  const handleClick = (e) => {
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 100);
    onClick?.(e);
  };

  return (
    <div 
      ref={buttonRef}
      className="portal-btn-wrapper"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button 
        className={`portal-btn ${isHovered ? 'hovered' : ''}`}
        onClick={handleClick}
      >
        <span className="portal-btn-content">{children}</span>
        <span className="portal-glow"></span>
      </button>
      <canvas 
        ref={canvasRef}
        className="portal-particles"
      />
    </div>
  );
}

// Floating element wrapper with parallax-like tilt
export function FloatingCard({ children, tiltStrength = 0.02 }) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      setRotation({
        x: -y * tiltStrength,
        y: x * tiltStrength
      });
    };

    const handleMouseLeave = () => {
      setRotation({ x: 0, y: 0 });
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [tiltStrength]);

  return (
    <div 
      ref={cardRef}
      className="floating-card"
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        transition: 'transform 0.1s ease-out'
      }}
    >
      {children}
    </div>
  );
}

// Entrance animation wrapper
export function FadeIn({ children, delay = 0 }) {
  return (
    <div 
      className="fade-in"
      style={{ 
        animationDelay: `${delay}s`,
        animationFillMode: 'both'
      }}
    >
      {children}
    </div>
  );
}

export default { PortalButton, FloatingCard, FadeIn };