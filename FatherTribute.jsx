import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FatherTribute() {
  const [scrollY, setScrollY] = useState(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Custom text reveal animation
  const TextReveal = ({ text, delay = 0, className = '' }) => {
    const words = text.split(' ');
    return (
      <motion.div className={className}>
        {words.map((word, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + i * 0.05, duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-block mr-2"
          >
            {word}
          </motion.span>
        ))}
      </motion.div>
    );
  };

  // Animated counter
  const Counter = ({ end, duration = 2, label }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
      const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          let current = 0;
          const increment = end / (duration * 60);
          const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 1000 / 60);
          return () => clearInterval(timer);
        }
      });
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, [end, duration]);

    return (
      <div ref={ref} className="text-center">
        <div className="text-5xl md:text-6xl font-bold text-gold mb-2 font-serif">
          {count}+
        </div>
        <p className="text-gray-300 text-sm md:text-base">{label}</p>
      </div>
    );
  };

  // Particle background
  const ParticleBackground = () => {
    const particles = Array.from({ length: 20 }, (_, i) => i);
    return (
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {particles.map(i => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold rounded-full opacity-20"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: Math.random() * window.innerHeight - 100,
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: Math.random() * 20 + 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>
    );
  };

  // Magnetic button effect
  const MagneticButton = ({ children, onClick }) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const ref = useRef(null);

    const handleMouseMove = e => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const x = e.clientX - rect.left - centerX;
      const y = e.clientY - rect.top - centerY;
      const distance = Math.sqrt(x * x + y * y);
      if (distance < 100) {
        setPosition({ x: x * 0.3, y: y * 0.3 });
      }
    };

    const handleMouseLeave = () => {
      setPosition({ x: 0, y: 0 });
    };

    return (
      <motion.button
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 15 }}
        className="px-8 py-3 bg-gold text-dark font-semibold rounded-lg hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all duration-300"
      >
        {children}
      </motion.button>
    );
  };

  return (
    <div ref={containerRef} className="bg-dark text-white min-h-screen font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Poppins:wght@300;400;500;600;700&display=swap');
        
        :root {
          --gold: #d4af37;
          --dark: #0a0e27;
          --dark-light: #1a1f3a;
          --gray: #94a3b8;
          --gray-light: #e2e8f0;
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          background-color: var(--dark);
          color: var(--gray-light);
          font-family: 'Poppins', sans-serif;
          overflow-x: hidden;
        }

        .font-serif {
          font-family: 'Playfair Display', serif;
        }

        .bg-dark {
          background-color: var(--dark);
        }

        .bg-dark-light {
          background-color: var(--dark-light);
        }

        .text-gold {
          color: var(--gold);
        }

        .text-gray {
          color: var(--gray);
        }

        .gold-gradient {
          background: linear-gradient(135deg, var(--gold), rgba(212, 175, 55, 0.6));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .glass {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .glow-text {
          text-shadow: 0 0 20px rgba(212, 175, 55, 0.3);
        }

        .subtle-grid {
          background-image:
            linear-gradient(rgba(212, 175, 55, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212, 175, 55, 0.03) 1px, transparent 1px);
          background-size: 100px 100px;
        }

        ::selection {
          background-color: var(--gold);
          color: var(--dark);
        }

        @media (max-width: 768px) {
          .font-serif {
            font-size: 1.875rem;
          }
        }
      `}</style>

      <ParticleBackground />

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 md:py-8 flex justify-between items-center glass"
      >
        <motion.div
          className="text-gold font-serif text-2xl md:text-3xl font-bold"
          whileHover={{ scale: 1.05 }}
        >
          ◆
        </motion.div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAudioPlaying(!isAudioPlaying)}
          className="text-gold hover:text-white transition-colors text-sm md:text-base"
        >
          {isAudioPlaying ? '🔊' : '🔇'}
        </motion.button>
      </motion.nav>

      {/* HERO SECTION */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center subtle-grid">
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-gold text-sm md:text-base uppercase tracking-[0.3em] mb-6 font-medium"
          >
            A Tribute to Legacy
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="font-serif text-6xl md:text-8xl font-bold mb-6 leading-tight glow-text"
          >
            The Man <br /> Who Built <br /> Our Foundation
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-gray-400 text-lg md:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed italic"
          >
            "The greatest legacy a father can leave is not wealth, but wisdom—not possessions, but presence."
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="flex flex-col md:flex-row gap-4 justify-center"
          >
            <MagneticButton onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
              Explore His Story
            </MagneticButton>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <div className="text-gold text-2xl">↓</div>
          </motion.div>
        </div>
      </section>

      {/* HERO DIVIDER */}
      <motion.div
        initial={{ height: 0 }}
        whileInView={{ height: 100 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-1 h-24 bg-gradient-to-b from-gold to-transparent mx-auto"
      />

      {/* JOURNEY SECTION */}
      <section className="py-20 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
        <TextReveal
          text="His Journey"
          className="font-serif text-5xl md:text-6xl font-bold mb-16 text-center"
        />

        <div className="space-y-16 md:space-y-24">
          {[
            { year: '1955', title: 'Born with Purpose', desc: 'Entered the world with quiet determination in his eyes.' },
            { year: '1978', title: 'Found His Calling', desc: 'Chose a path of service, putting family first in every decision.' },
            { year: '1982', title: 'Built a Home', desc: 'With his own hands, created a sanctuary for his loved ones.' },
            { year: '2005', title: 'Wisdom Shared', desc: 'Became the guide and mentor everyone turned to in times of need.' },
            { year: '2024', title: 'Legacy Continues', desc: 'His influence ripples through generations, a testament to a life well-lived.' },
          ].map((milestone, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`flex gap-8 md:gap-16 ${i % 2 === 1 ? 'flex-row-reverse' : ''}`}
            >
              <div className="flex-shrink-0 w-24 md:w-32">
                <div className="text-gold font-serif text-3xl md:text-4xl font-bold">{milestone.year}</div>
              </div>
              <div className="flex-1 pb-8 md:pb-16 border-l-2 border-gold/30 pl-6 md:pl-8">
                <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3">{milestone.title}</h3>
                <p className="text-gray-400 text-lg">{milestone.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DIVIDER */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="w-40 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto my-20 md:my-32"
      />

      {/* VALUES SECTION */}
      <section className="py-20 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
        <TextReveal
          text="Core Values"
          className="font-serif text-5xl md:text-6xl font-bold mb-16 text-center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[
            {
              icon: '⚡',
              title: 'Strength',
              desc: 'Not just physical, but moral—standing firm for what is right.',
            },
            {
              icon: '🛡️',
              title: 'Sacrifice',
              desc: 'Putting others before himself, every single day, without fanfare.',
            },
            {
              icon: '📖',
              title: 'Wisdom',
              desc: 'Teaching through example, words spoken with intention and care.',
            },
            {
              icon: '❤️',
              title: 'Love',
              desc: 'Unconditional, patient, expressed in actions rather than words.',
            },
            {
              icon: '🌱',
              title: 'Growth',
              desc: 'Always learning, always evolving, inspiring others to do the same.',
            },
            {
              icon: '🏛️',
              title: 'Legacy',
              desc: 'Building something that outlasts him—a foundation for generations.',
            },
          ].map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(212, 175, 55, 0.1)' }}
              className="glass p-8 md:p-10 rounded-xl hover:border-gold transition-all duration-300"
            >
              <div className="text-5xl mb-4">{value.icon}</div>
              <h3 className="text-2xl font-bold mb-3 font-serif">{value.title}</h3>
              <p className="text-gray-400 leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DIVIDER */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-1 h-24 bg-gradient-to-b from-gold to-transparent mx-auto my-20 md:my-32"
      />

      {/* ACHIEVEMENTS SECTION */}
      <section className="py-20 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
        <TextReveal
          text="By the Numbers"
          className="font-serif text-5xl md:text-6xl font-bold mb-16 text-center"
        />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <Counter end={69} label="Years of Impact" />
          <Counter end={1000} label="Days of Dedication" />
          <Counter end={3} label="Children Raised" />
          <Counter end={100} label="Lives Touched" />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 text-lg md:text-xl mt-16 max-w-3xl mx-auto"
        >
          But numbers can never capture the true measure of a man. It's not in statistics, but in the warmth of his presence, the weight of his wisdom, and the depth of his love.
        </motion.p>
      </section>

      {/* FAMILY SECTION */}
      <section className="py-20 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
        <TextReveal
          text="Family Gallery"
          className="font-serif text-5xl md:text-6xl font-bold mb-16 text-center"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative h-48 md:h-72 rounded-xl overflow-hidden glass group cursor-pointer"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent" />
              <div className="flex items-center justify-center h-full">
                <span className="text-6xl md:text-8xl opacity-30">📸</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 text-lg mt-12 md:mt-16"
        >
          Each moment captured is a memory, each memory is a piece of forever.
        </motion.p>
      </section>

      {/* DIVIDER */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="w-40 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto my-20 md:my-32"
      />

      {/* LETTER SECTION */}
      <section className="py-20 md:py-32 px-6 md:px-12 max-w-3xl mx-auto">
        <TextReveal
          text="A Letter"
          className="font-serif text-5xl md:text-6xl font-bold mb-8 text-center"
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 mb-12 text-lg"
        >
          Words we wish we'd said more often:
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          viewport={{ once: true }}
          className="glass p-10 md:p-16 rounded-xl"
        >
          <p className="text-lg md:text-xl leading-relaxed text-gray-300 mb-6">
            Dear Dad,
          </p>

          <p className="text-base md:text-lg leading-relaxed text-gray-400 mb-6">
            Thank you for showing us that strength is not about never falling, but about rising every single time. Thank you for the quiet sacrifices that went unnoticed, the sleepless nights spent worrying about us, the dreams you deferred so ours could flourish.
          </p>

          <p className="text-base md:text-lg leading-relaxed text-gray-400 mb-6">
            You taught us that wisdom isn't found in books alone, but in the choices we make when no one is watching. You showed us love that didn't demand recognition, that didn't ask for gratitude, that simply existed in the way you looked at us.
          </p>

          <p className="text-base md:text-lg leading-relaxed text-gray-400 mb-6">
            Your legacy isn't in what you accumulated, but in who we've become because you were in our lives. You built a foundation so solid that we can face anything. And as we grow, we see more clearly: you were never just a father. You were a hero who came home every night.
          </p>

          <p className="text-lg md:text-xl leading-relaxed text-gray-300">
            We love you, more than words could ever say.
          </p>
        </motion.div>
      </section>

      {/* DIVIDER */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-1 h-24 bg-gradient-to-b from-gold to-transparent mx-auto my-20 md:my-32"
      />

      {/* FINAL SCENE */}
      <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-20 md:py-0">
        <motion.div
          className="absolute inset-0 opacity-40"
          animate={{
            background: [
              'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
              'radial-gradient(circle at 50% 60%, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
              'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            viewport={{ once: true }}
            className="font-serif text-5xl md:text-7xl font-bold mb-8 glow-text leading-tight"
          >
            His Spirit Lives On
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1 }}
            viewport={{ once: true }}
            className="text-lg md:text-2xl text-gray-400 mb-12 italic leading-relaxed"
          >
            In every choice we make, every kindness we show, every sacrifice we give—he is there. His legacy is not carved in stone, but lived in our hearts, passed down through every generation to come.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
            viewport={{ once: true }}
            className="text-gold text-xl md:text-2xl font-serif font-bold"
          >
            Forever in our hearts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 text-6xl md:text-8xl"
          >
            ◆
          </motion.div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 md:py-16 px-6 md:px-12 border-t border-gold/20 mt-20 md:mt-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12 text-center md:text-left">
            <div>
              <div className="text-gold font-serif text-2xl md:text-3xl font-bold mb-2">◆</div>
              <p className="text-gray-400">A tribute to love, strength, and legacy.</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">
                Created with heartfelt dedication
              </p>
            </div>
            <div className="flex justify-center md:justify-end gap-4">
              <motion.a
                href="https://github.com"
                whileHover={{ scale: 1.1 }}
                className="text-gold hover:text-white transition-colors text-lg"
                title="GitHub Repository"
              >
                GitHub
              </motion.a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center text-gray-500 text-xs md:text-sm border-t border-gold/10 pt-8"
          >
            <p>© 2024 A Father's Legacy. All moments cherished, all love eternal.</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
