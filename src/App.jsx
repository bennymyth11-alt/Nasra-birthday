import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Sparkles,
  RotateCcw,
  X,
  Gift,
  Heart,
  Gamepad2,
  Wand2,
  Flower2,
  Trash2,
} from 'lucide-react';
import {
  NAV_ITEMS,
  QUIZ_QUESTIONS,
  INTERACTIVE_CARDS,
  UNSAID_PARAGRAPHS,
  STARLIGHT_JAR_NOTES,
  LETTER_PARAGRAPHS,
} from './data';

const LOCAL_MP3_PATH = `${import.meta.env.BASE_URL}assets/music/nasra-birthday-song.mp3`;

/* ==================== GAME 1: PETAL CATCHER ==================== */
function PetalCatcherGame({ onCelebrate }) {
  const [status, setStatus] = useState('idle'); // idle | playing | over
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [basketX, setBasketX] = useState(50);
  const [items, setItems] = useState([]);
  const [feedback, setFeedback] = useState('');

  const arenaRef = useRef(null);
  const basketRef = useRef(50);
  const scoreRef = useRef(0);
  const timeLeftRef = useRef(25);
  const itemsRef = useRef([]);
  const feedbackTimeoutRef = useRef(null);

  const showFeed = (text) => {
    if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current);
    setFeedback(text);
    feedbackTimeoutRef.current = setTimeout(() => {
      setFeedback((prev) => (prev === text ? '' : prev));
      feedbackTimeoutRef.current = null;
    }, 950);
  };

  const moveBasket = (nextPct) => {
    const arenaWidth = arenaRef.current?.clientWidth ?? 0;
    const basketHalfWidthPct = arenaWidth > 0 ? (42 / arenaWidth) * 100 : 10;
    const clamped = Math.max(basketHalfWidthPct, Math.min(100 - basketHalfWidthPct, nextPct));
    basketRef.current = clamped;
    setBasketX(clamped);
  };

  const startGame = () => {
    scoreRef.current = 0;
    itemsRef.current = [];
    basketRef.current = 50;
    setScore(0);
    timeLeftRef.current = 25;
    setTimeLeft(25);
    setBasketX(50);
    setItems([]);
    setFeedback('');
    setStatus('playing');
  };

  useEffect(() => {
    if (status !== 'playing') return undefined;

    const handleKey = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveBasket(basketRef.current - 7);
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveBasket(basketRef.current + 7);
      }
    };
    window.addEventListener('keydown', handleKey);

    const pool = [
      { emoji: '🌷', pts: 10, msg: '+10 Tulip! 🌷' },
      { emoji: '🌸', pts: 10, msg: '+10 Blossom! 🌸' },
      { emoji: '🎂', pts: 15, msg: '+15 Birthday Cake! 🎂' },
      { emoji: '⭐', pts: 25, msg: '+25 Lucky Star! ✨' },
      { emoji: '📜', pts: -10, msg: '-10 Bannu’s 50 Paragraphs!! 😭' },
    ];

    const spawnTimer = setInterval(() => {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      itemsRef.current.push({
        id: `${Date.now()}-${Math.random()}`,
        x: 10 + Math.random() * 80,
        y: -4,
        speed: 0.72 + Math.random() * 0.55,
        ...pick,
      });
    }, 540);

    const clockTimer = setInterval(() => {
      timeLeftRef.current = Math.max(0, timeLeftRef.current - 1);
      setTimeLeft(timeLeftRef.current);
      if (timeLeftRef.current === 0) {
        setStatus('over');
        setBestScore((best) => Math.max(best, scoreRef.current));
        onCelebrate(['🏆', '🌷', '🎉', '✨']);
      }
    }, 1000);

    let frameId;
    let previousFrameTime = 0;
    const loop = (timestamp) => {
      const frameScale = previousFrameTime
        ? Math.min((timestamp - previousFrameTime) / (1000 / 60), 3)
        : 1;
      previousFrameTime = timestamp;
      const next = [];
      const arenaWidth = arenaRef.current?.clientWidth ?? 0;
      const catchRadiusPct = arenaWidth > 0 ? (56 / arenaWidth) * 100 : 13;
      itemsRef.current.forEach((item) => {
        const ny = item.y + item.speed * frameScale;
        const caught = ny >= 80 && ny <= 94 && Math.abs(item.x - basketRef.current) < catchRadiusPct;
        if (caught) {
          scoreRef.current = Math.max(0, scoreRef.current + item.pts);
          setScore(scoreRef.current);
          showFeed(item.msg);
        } else if (ny < 104) {
          next.push({ ...item, y: ny });
        }
      });
      itemsRef.current = next;
      setItems([...next]);
      frameId = requestAnimationFrame(loop);
    };
    frameId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('keydown', handleKey);
      clearInterval(spawnTimer);
      clearInterval(clockTimer);
      cancelAnimationFrame(frameId);
      if (feedbackTimeoutRef.current) {
        clearTimeout(feedbackTimeoutRef.current);
        feedbackTimeoutRef.current = null;
      }
    };
  }, [status, onCelebrate]);

  const handlePointer = (e) => {
    if (status !== 'playing' || !arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    moveBasket(pct);
  };

  const getRank = () => {
    if (score >= 180) return '👑 Supreme Flower Queen of January 1st!';
    if (score >= 100) return '🌷 Certified Petal Catcher Pro!';
    return '😭 Bannu’s Paragraphs Almost Got You!';
  };

  return (
    <div>
      <div className="game-hud">
        <span className="hud-pill">Score: {score}</span>
        <span className="hud-pill">⏱ {timeLeft}s</span>
        <span className="hud-pill">🏆 Best: {bestScore}</span>
      </div>

      <div
        ref={arenaRef}
        className="game-arena"
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
      >
        {feedback && <div className="game-feedback">{feedback}</div>}

        {items.map((item) => (
          <span
            key={item.id}
            className="game-falling-item"
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            {item.emoji}
          </span>
        ))}

        <div className="game-basket" style={{ left: `${basketX}%` }}>
          🧺
        </div>

        {status !== 'playing' && (
          <div className="game-overlay">
            {status === 'idle' ? (
              <>
                <h3>Catch the Blooms, Dodge the Paragraphs!</h3>
                <p style={{ color: 'var(--ink-muted)', maxWidth: 420 }}>
                  Slide your mouse, drag your finger, or use Left/Right arrows to catch birthday treats.
                </p>
                <div className="game-legend">
                  <span>🌷 +10</span>
                  <span>🎂 +15</span>
                  <span>⭐ +25</span>
                  <span>📜 Bannu&apos;s Essay -10</span>
                </div>
                <button className="btn-primary" onClick={startGame}>
                  Start 25s Challenge 🎮
                </button>
              </>
            ) : (
              <>
                <div style={{ fontSize: '2.4rem', marginBottom: '0.3rem' }}>🎉🏆🌷</div>
                <h3>Final Score: {score}</h3>
                <p style={{ fontWeight: 700, color: 'var(--pink-rose)', marginBottom: '1.1rem' }}>
                  {getRank()}
                </p>
                <button className="btn-primary" onClick={startGame}>
                  <RotateCcw size={17} /> Play Again
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {status === 'playing' && (
        <div className="mobile-pad">
          <button className="btn-soft" onClick={() => moveBasket(basketRef.current - 12)}>
            ◀ Move Left
          </button>
          <button className="btn-soft" onClick={() => moveBasket(basketRef.current + 12)}>
            Move Right ▶
          </button>
        </div>
      )}
    </div>
  );
}

/* ==================== GAME 2: STARLIGHT WISHING JAR ==================== */
function StarlightJar({ onCelebrate }) {
  const [collected, setCollected] = useState([]);
  const [currentNote, setCurrentNote] = useState(null);
  const [shaking, setShaking] = useState(false);
  const shakeTimeoutRef = useRef(null);

  useEffect(() => () => clearTimeout(shakeTimeoutRef.current), []);

  const pullNote = () => {
    if (shakeTimeoutRef.current) clearTimeout(shakeTimeoutRef.current);
    setShaking(true);
    shakeTimeoutRef.current = setTimeout(() => {
      setShaking(false);
      shakeTimeoutRef.current = null;
    }, 500);

    const remaining = STARLIGHT_JAR_NOTES.map((_, i) => i).filter((i) => !collected.includes(i));
    const pool = remaining.length > 0 ? remaining : STARLIGHT_JAR_NOTES.map((_, i) => i);
    const chosenIndex = pool[Math.floor(Math.random() * pool.length)];

    setCurrentNote(STARLIGHT_JAR_NOTES[chosenIndex]);
    if (!collected.includes(chosenIndex)) {
      const next = [...collected, chosenIndex];
      setCollected(next);
      if (next.length === STARLIGHT_JAR_NOTES.length) {
        onCelebrate(['🌟', '✨', '🌷', '🏆', '💛']);
      } else {
        onCelebrate(['✨', '⭐', '🌷']);
      }
    }
  };

  return (
    <div className="jar-stage">
      <p style={{ color: 'var(--ink-muted)', marginBottom: '0.4rem' }}>
        Tap the glowing jar to shake out a hidden note, compliment, or birthday dare.
      </p>
      <span className="hud-pill">
        Stars Collected: {collected.length} / {STARLIGHT_JAR_NOTES.length} ✨
      </span>

      <div className="jar-visual-wrap">
        <div
          className={`star-jar ${shaking ? 'shaking' : ''}`}
          onClick={pullNote}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              pullNote();
            }
          }}
          aria-label="Shake starlight wishing jar"
        >
          <div className="jar-lid" />
          {['⭐', '🌷', '✨', '🌸', '💫', '🎀', '🌟', '💮', '💛'].map((icon, i) => (
            <span key={i} className="jar-star-dot" style={{ animationDelay: `${i * 0.2}s` }}>
              {icon}
            </span>
          ))}
        </div>
      </div>

      <button className="btn-primary" onClick={pullNote}>
        <Wand2 size={18} /> Shake &amp; Pull a Star ✨
      </button>

      {currentNote && (
        <div key={currentNote.text} className="jar-note-card">
          <span className="jar-note-tag">{currentNote.tag}</span>
          <p className="jar-note-text">{currentNote.text}</p>
        </div>
      )}

      {collected.length === STARLIGHT_JAR_NOTES.length && (
        <div className="jar-bonus-banner">
          🏆 You collected all 10 stars! Bonus secret unlocked: Bannu is genuinely glad to have a friend like you, Nasra. 🌷
        </div>
      )}
    </div>
  );
}

/* ==================== GAME 3: CLICK-TO-BLOOM GARDEN ==================== */
function BloomGarden({ onCelebrate }) {
  const [flowers, setFlowers] = useState([]);
  const blooms = ['🌷', '🌹', '🌸', '🌼', '🪷', '🌺', '🌻'];

  const plantFlower = (xPct, stemHeight) => {
    const head = blooms[Math.floor(Math.random() * blooms.length)];
    setFlowers((prev) => [...prev.slice(-45), { id: `${Date.now()}-${Math.random()}`, xPct, stemHeight, head }]);
  };

  const plantAt = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const clickYFromBottom = rect.height - (e.clientY - rect.top);
    plantFlower(xPct, Math.max(45, Math.min(250, clickYFromBottom)));
  };

  const plantBouquet = () => {
    const batch = Array.from({ length: 8 }, (_, i) => ({
      id: `${Date.now()}-b-${i}`,
      xPct: 12 + i * 10.5 + (Math.random() * 4 - 2),
      stemHeight: 75 + Math.floor(Math.random() * 145),
      head: blooms[Math.floor(Math.random() * blooms.length)],
    }));
    setFlowers((prev) => [...prev.slice(-38), ...batch]);
    onCelebrate(['🌷', '🌸', '🌼', '✨']);
  };

  return (
    <div>
      <div
        className="bloom-canvas"
        onClick={plantAt}
        role="button"
        tabIndex={0}
        aria-label="Plant a flower in the garden"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            plantFlower(50, 125);
          }
        }}
      >
        <div className="bloom-moon" />
        {flowers.length === 0 && (
          <div className="bloom-hint">✨ Tap anywhere in this twilight sky to grow your own flowers ✨</div>
        )}
        {flowers.map((f) => (
          <div key={f.id} className="planted-flower" style={{ left: `${f.xPct}%` }}>
            <span className="planted-head">{f.head}</span>
            <div className="planted-stem" style={{ height: `${f.stemHeight}px` }} />
          </div>
        ))}
      </div>

      <div className="bloom-toolbar">
        <span className="hud-pill">Flowers Grown: {flowers.length} 🌷</span>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={plantBouquet}>
            <Flower2 size={17} /> Plant Random Bouquet 💐
          </button>
          <button className="btn-soft" onClick={() => setFlowers([])}>
            <Trash2 size={16} /> Clear
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==================== NEW YEAR FIREWORKS CANVAS ==================== */
function FireworksCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId;
    let particles = [];
    const colors = ['#ffd875', '#ff9ec4', '#d8b4fe', '#fff3c4', '#f8a5c2', '#b8f2e6'];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const launchBurst = (x, y) => {
      const count = reduced ? 12 : 34;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = 1.4 + Math.random() * 3.4;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          radius: 1.6 + Math.random() * 2.2,
        });
      }
    };

    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      launchBurst(e.clientX - rect.left, e.clientY - rect.top);
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        launchBurst(canvas.width / 2, canvas.height / 2);
      }
    };
    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('keydown', handleKeyDown);

    const autoInterval = setInterval(() => {
      if (!reduced) {
        launchBurst(
          canvas.width * (0.15 + Math.random() * 0.7),
          canvas.height * (0.15 + Math.random() * 0.45)
        );
      }
    }, 1500);

    const render = () => {
      ctx.fillStyle = 'rgba(39, 29, 54, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      particles = particles.filter((p) => p.alpha > 0.03);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.alpha *= 0.975;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animationId);
      clearInterval(autoInterval);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('click', handleClick);
      canvas.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fireworks-canvas"
      role="button"
      tabIndex={0}
      aria-label="Launch a firework burst"
    />
  );
}

/* ==================== MAIN APP ==================== */
export default function App() {
  const [entered, setEntered] = useState(false);
  const [isOpeningIntro, setIsOpeningIntro] = useState(false);

  const [activeNav, setActiveNav] = useState('beginning');
  const navLinksRef = useRef(null);
  const [burstItems, setBurstItems] = useState([]);
  const burstTimeoutRef = useRef(null);
  const [sparkles, setSparkles] = useState([]);

  const [candlesLit, setCandlesLit] = useState(true);
  const [wishModalOpen, setWishModalOpen] = useState(false);
  const [wishText, setWishText] = useState('');
  const [wishSent, setWishSent] = useState(false);

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizFinished, setQuizFinished] = useState(false);

  const [cardReplies, setCardReplies] = useState({});
  const [dodgeOffsets, setDodgeOffsets] = useState({});

  const [visibleParas, setVisibleParas] = useState({});
  const paraRefs = useRef([]);

  const [playgroundTab, setPlaygroundTab] = useState('catcher');

  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const [foundSecrets, setFoundSecrets] = useState({ tulip: false, star: false, sneaky: false });
  const [secretToast, setSecretToast] = useState('');
  const secretToastTimeoutRef = useRef(null);
  const [finalJokeOpen, setFinalJokeOpen] = useState(false);

  const secretCount = Object.values(foundSecrets).filter(Boolean).length;

  const [ambientPetals] = useState(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${(i * 6 + (i % 4)) % 98}%`,
      size: 11 + (i % 4) * 4,
      duration: 11 + (i % 6) * 2.5,
      delay: -(i * 1.4),
      color: i % 3 === 0 ? '#f7b7d2' : i % 3 === 1 ? '#e2cdfa' : '#ffd8e6',
    }))
  );

  const triggerPetalBurst = useCallback((emojis = ['🌷', '🌸', '✨', '🎀', '💮', '💛']) => {
    if (burstTimeoutRef.current) clearTimeout(burstTimeoutRef.current);
    const items = Array.from({ length: 22 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 22;
      const dist = 110 + Math.random() * 190;
      return {
        id: `${Date.now()}-${idx}`,
        emoji: emojis[idx % emojis.length],
        tx: `${Math.cos(angle) * dist}px`,
        ty: `${Math.sin(angle) * dist}px`,
        rot: `${Math.floor(Math.random() * 360 - 180)}deg`,
      };
    });
    setBurstItems(items);
    burstTimeoutRef.current = setTimeout(() => {
      setBurstItems([]);
      burstTimeoutRef.current = null;
    }, 1500);
  }, []);

  const showToast = (msg) => {
    if (secretToastTimeoutRef.current) clearTimeout(secretToastTimeoutRef.current);
    setSecretToast(msg);
    secretToastTimeoutRef.current = setTimeout(() => {
      setSecretToast((prev) => (prev === msg ? '' : prev));
      secretToastTimeoutRef.current = null;
    }, 4200);
  };

  useEffect(() => () => {
    clearTimeout(burstTimeoutRef.current);
    clearTimeout(secretToastTimeoutRef.current);
  }, []);

  const startBackgroundMusic = () => {
    const audio = document.getElementById('nasra-background-audio');
    if (!audio || !audio.paused) return;
    audio.volume = 0.35;
    void audio.play().catch(() => audio.pause());
  };

  const handleEnterUniverse = () => {
    setIsOpeningIntro(true);
    triggerPetalBurst(['🌷', '🌸', '✨', '💌', '🎀']);
    startBackgroundMusic();
    setTimeout(() => setEntered(true), 780);
  };

  useEffect(() => {
    if (!entered) return undefined;
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let lastTime = 0;
    const onMove = (e) => {
      const now = Date.now();
      if (now - lastTime < 85) return;
      lastTime = now;
      const id = `${now}-${Math.random()}`;
      setSparkles((prev) => [...prev.slice(-10), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setSparkles((prev) => prev.filter((s) => s.id !== id)), 800);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [entered]);

  useEffect(() => {
    if (!entered) return;
    const nav = navLinksRef.current;
    const activePill = nav?.querySelector(`[data-nav-id="${activeNav}"]`);
    if (!nav || !activePill) return;
    const navLeft = nav.getBoundingClientRect().left;
    const pillRect = activePill.getBoundingClientRect();
    const pillCenter = pillRect.left - navLeft + nav.scrollLeft + pillRect.width / 2;
    nav.scrollTo({ left: pillCenter - nav.clientWidth / 2, behavior: 'smooth' });
  }, [activeNav, entered]);

  useEffect(() => {
    if (!entered) return undefined;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );
    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) sectionObserver.observe(el);
    });

    const paraObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = entry.target.getAttribute('data-index');
            setVisibleParas((prev) => ({ ...prev, [idx]: true }));
          }
        });
      },
      { threshold: 0.25 }
    );
    paraRefs.current.forEach((el) => {
      if (el) paraObserver.observe(el);
    });

    return () => {
      sectionObserver.disconnect();
      paraObserver.disconnect();
    };
  }, [entered]);

  useEffect(() => {
    if (!wishModalOpen && !finalJokeOpen) return undefined;
    const handleModalKeyDown = (event) => {
      if (event.key === 'Escape') {
        setWishModalOpen(false);
        setFinalJokeOpen(false);
      }
    };
    window.addEventListener('keydown', handleModalKeyDown);
    return () => window.removeEventListener('keydown', handleModalKeyDown);
  }, [wishModalOpen, finalJokeOpen]);

  const currentQuestion = QUIZ_QUESTIONS[quizIndex];

  const handleNextQuestion = () => {
    if (quizIndex + 1 < QUIZ_QUESTIONS.length) {
      setQuizIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
      triggerPetalBurst(['🏆', '🌷', '🎉', '✨', '😭']);
    }
  };

  const handleCardYes = (card) => {
    setCardReplies((prev) => ({ ...prev, [card.id]: card.yesReply }));
    triggerPetalBurst(['🌷', '✨', '🎀', '🌸']);
  };

  const handleCardNo = (card) => {
    setCardReplies((prev) => ({ ...prev, [card.id]: card.noReply }));
    if (card.dodgeNo) {
      setDodgeOffsets((prev) => ({
        ...prev,
        [card.id]: { x: Math.floor(Math.random() * 110 - 55), y: Math.floor(Math.random() * 50 - 25) },
      }));
    }
  };

  const handleOpenLetter = () => {
    if (envelopeOpen) return;
    setEnvelopeOpen(true);
    triggerPetalBurst(['💌', '🌷', '🌸', '✨', '💛']);
    setTimeout(() => setShowLetter(true), 650);
  };

  const triggerSecretTulip = () => {
    setFoundSecrets((prev) => ({ ...prev, tulip: true }));
    triggerPetalBurst(['🌷', '🌸', '✨']);
    showToast('🌷 Secret Garden Note: You make ordinary days feel a lot lighter, Nasra. Happy Birthday!');
  };

  const triggerSecretStar = () => {
    setFoundSecrets((prev) => ({ ...prev, star: true }));
    triggerPetalBurst(['⭐', '✨', '🌟']);
    showToast('⭐ Bannu was here. (Claiming the first star of the New Year for you!)');
  };

  const triggerSneakySecret = () => {
    setFoundSecrets((prev) => ({ ...prev, sneaky: true }));
    setFinalJokeOpen(true);
    triggerPetalBurst(['💀', '🌷', '😭', '✨']);
  };

  return (
    <>
      <audio
        id="nasra-background-audio"
        src={LOCAL_MP3_PATH}
        loop
        preload="none"
        hidden
        aria-hidden="true"
        tabIndex={-1}
        onError={(event) => event.currentTarget.pause()}
      />

      <div className="petals-layer" aria-hidden="true">
        {ambientPetals.map((p) => (
          <span
            key={p.id}
            className="floating-petal"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size * 1.3}px`,
              background: p.color,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {burstItems.length > 0 && (
        <div className="petal-burst-layer" aria-hidden="true">
          {burstItems.map((item) => (
            <span
              key={item.id}
              className="burst-particle"
              style={{ '--tx': item.tx, '--ty': item.ty, '--rot': item.rot }}
            >
              {item.emoji}
            </span>
          ))}
        </div>
      )}

      {sparkles.map((s) => (
        <span key={s.id} className="cursor-sparkle" style={{ left: s.x, top: s.y }}>
          ✦
        </span>
      ))}

      {!entered ? (
        <main className={`intro-screen ${isOpeningIntro ? 'is-leaving' : ''}`}>
          <div className="intro-card">
            <span className="intro-tag">FROM BANNU 🌷</span>
            <p className="intro-pretitle">To someone who deserves a little extra happiness today.</p>
            <h1 className="intro-title">Happy Birthday, Nasra!</h1>
            <p className="intro-subtitle">
              One birthday, one new year, and an entire little website dedicated to you.
            </p>

            <div className="intro-envelope-wrap">
              <div
                className={`intro-envelope ${isOpeningIntro ? 'opening' : ''}`}
                onClick={handleEnterUniverse}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleEnterUniverse()}
                aria-label="Open birthday envelope"
              >
                <div className="intro-wax-seal">🌷</div>
                <div className="intro-flowers-ring" aria-hidden="true">
                  <span>🌸</span>
                  <span>🌼</span>
                </div>
              </div>
            </div>

            <button className="btn-primary" onClick={handleEnterUniverse}>
              Open your little surprise ♡
            </button>
          </div>
        </main>
      ) : (
        <>
          <header className="floating-nav-wrap">
            <nav ref={navLinksRef} className="nav-links" aria-label="Birthday sections">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-nav-id={item.id}
                  className={`nav-pill ${activeNav === item.id ? 'active' : ''}`}
                >
                  <span>{item.emoji}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </header>

          {/* 1. DREAMY FLOWER GARDEN */}
          <section id="beginning" className="section-block garden-section">
            <span className="firefly" style={{ top: '20%', left: '14%' }} />
            <span className="firefly" style={{ top: '34%', right: '18%', animationDelay: '1.8s' }} />
            <span className="firefly" style={{ bottom: '22%', left: '24%', animationDelay: '3.1s' }} />
            <span className="butterfly" style={{ top: '24%', left: '8%' }}>🦋</span>
            <span className="butterfly" style={{ bottom: '20%', right: '14%', animationDelay: '4s' }}>🦋</span>

            <div className="container">
              <div className="garden-hero-card">
                <div className="garden-floral-crown" aria-hidden="true">🌹 🌷 🌸 🌼 🪷</div>
                <span className="section-kicker">Welcome to your little universe</span>
                <h1 className="garden-title">A Little Universe for Nasra</h1>
                <p className="garden-lead">
                  Part dreamy flower garden, part chaotic mini-arcade, part mildly annoying quiz —
                  all made just to remind you how genuinely appreciated you are on January 1st.
                </p>

                <div className="garden-badges">
                  <span className="garden-badge">🌷 Dedicated to Nasra</span>
                  <span className="garden-badge">🎆 January 1st • Birthday + New Year</span>
                  <span className="garden-badge">💌 Handcrafted by Bannu</span>
                </div>

                <a href="#birthday" className="btn-primary hero-cta" style={{ textDecoration: 'none' }}>
                  Explore Your Birthday Corner 🎀
                </a>

                <button
                  className="secret-tulip-btn"
                  onClick={triggerSecretTulip}
                  title="A suspiciously glowing tulip..."
                  aria-label="Hidden surprise flower"
                >
                  🌷
                </button>
              </div>
            </div>
          </section>

          {/* 2. BIRTHDAY CELEBRATION */}
          <section id="birthday" className="section-block birthday-section">
            <div className="balloon balloon-pink" style={{ top: '12%', left: '6%' }} />
            <div className="balloon balloon-gold" style={{ top: '22%', right: '8%', animationDelay: '1.2s' }} />
            <div className="balloon balloon-lavender" style={{ bottom: '16%', left: '10%', animationDelay: '2.4s' }} />
            <div className="balloon balloon-pink" style={{ bottom: '20%', right: '7%', animationDelay: '0.7s' }} />

            <div className="container">
              <div className="section-header">
                <span className="section-kicker">🌸 🎀 Celebration Time 🎀 🌸</span>
                <h2 className="section-heading">Today is YOUR day, Nasra!</h2>
              </div>

              <div className="birthday-stage">
                <div className="cake-wrapper">
                  <p className="cake-hint">
                    {candlesLit ? 'Tap the cake to blow out the candles ✨' : 'Candles blown out! Tap again to relight them 🎂'}
                  </p>
                  <div
                    className="cake-scene"
                    onClick={() => {
                      const next = !candlesLit;
                      setCandlesLit(next);
                      if (!next) triggerPetalBurst(['🎉', '✨', '🎂', '🌸', '💛']);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        const next = !candlesLit;
                        setCandlesLit(next);
                        if (!next) triggerPetalBurst(['🎉', '✨', '🎂', '🌸', '💛']);
                      }
                    }}
                  >
                    <div className="candles-row">
                      {[0, 1, 2].map((c) => (
                        <div key={c} className="candle">
                          <span className={`flame ${candlesLit ? '' : 'out'}`} />
                        </div>
                      ))}
                    </div>
                    <div className="cake-top-tier" />
                    <div className="cake-bottom-tier">Nasra ♡</div>
                    <div className="cake-plate" />
                  </div>
                </div>

                <div className="countdown-grid">
                  <div className="count-box"><div className="count-num">JAN 01</div><div className="count-label">Iconic Birthdate</div></div>
                  <div className="count-box"><div className="count-num">365</div><div className="count-label">New Opportunities</div></div>
                  <div className="count-box"><div className="count-num">100%</div><div className="count-label">Main Character</div></div>
                  <div className="count-box"><div className="count-num">∞</div><div className="count-label">Reasons to Smile</div></div>
                </div>

                <p className="birthday-quote">
                  “365 new opportunities, another beautiful year, and one more reason to celebrate YOU.”
                </p>
                <p className="birthday-playful">
                  Imagine being born on the first day of the year. Main character energy, honestly.
                </p>

                <div className="birthday-actions">
                  <button
                    className="btn-primary"
                    onClick={() => {
                      setWishSent(false);
                      setWishText('');
                      setWishModalOpen(true);
                      triggerPetalBurst(['✨', '🌟', '🌷', '💫']);
                    }}
                  >
                    <Sparkles size={18} /> Make a birthday wish ✨
                  </button>
                  <button className="btn-soft" onClick={() => triggerPetalBurst(['🎉', '🎊', '🌸', '🎀', '✨'])}>
                    Launch Extra Confetti 🎉
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 3. QUIZ & INTERACTIVE CARDS */}
          <section id="quiz" className="section-block quiz-section">
            <div className="container">
              <div className="section-header">
                <span className="section-kicker">Playful &amp; Slightly Chaotic</span>
                <h2 className="section-heading">How well do you know your favourite Bannu? 🤨</h2>
                <p className="section-sub">10 deeply scientific questions. Every answer is judged with affection.</p>
              </div>

              <div className="quiz-card">
                {!quizFinished ? (
                  <>
                    <div className="quiz-meta">
                      <span>Question {quizIndex + 1} of {QUIZ_QUESTIONS.length}</span>
                      <span>Official Bannu Exam 📝</span>
                    </div>
                    <div className="quiz-progress-bar">
                      <div className="quiz-progress-fill" style={{ width: `${((quizIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }} />
                    </div>
                    <h3 className="quiz-question">{currentQuestion.question}</h3>
                    <div className="quiz-options">
                      {currentQuestion.options.map((opt, idx) => (
                        <button
                          key={opt.text}
                          className={`quiz-option-btn ${selectedOption === idx ? 'selected' : ''}`}
                          onClick={() => setSelectedOption(idx)}
                        >
                          {opt.text}
                        </button>
                      ))}
                    </div>
                    {selectedOption !== null && (
                      <>
                        <div className="quiz-reaction">{currentQuestion.options[selectedOption].reaction}</div>
                        <div className="quiz-next-row">
                          <button className="btn-primary" onClick={handleNextQuestion}>
                            {quizIndex + 1 === QUIZ_QUESTIONS.length ? 'See Your Reward 🎁' : 'Next Question →'}
                          </button>
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <div className="quiz-result">
                    <div style={{ fontSize: '2.6rem', marginBottom: '0.5rem' }}>🏆🌷🎉</div>
                    <h3>10 / 10 Certified Bestie!</h3>
                    <p style={{ fontSize: '1.1rem', color: 'var(--ink)', marginBottom: '1.6rem' }}>
                      Congratulations! You&apos;ve successfully survived Bannu&apos;s unnecessary questions.
                      Your reward is another paragraph. 😭🌷
                    </p>
                    <button
                      className="btn-soft"
                      onClick={() => {
                        setQuizIndex(0);
                        setSelectedOption(null);
                        setQuizFinished(false);
                      }}
                    >
                      <RotateCcw size={16} /> Replay Quiz
                    </button>
                  </div>
                )}
              </div>

              <div className="section-header" style={{ marginBottom: '2.2rem' }}>
                <span className="section-kicker">Honesty Check</span>
                <h2 className="section-heading">Okay, now answer these important questions.</h2>
              </div>

              <div className="questions-grid">
                {INTERACTIVE_CARDS.map((card) => {
                  const offset = dodgeOffsets[card.id] || { x: 0, y: 0 };
                  return (
                    <div key={card.id} className="fun-card">
                      <h4>{card.question}</h4>
                      <div className="fun-card-btns">
                        <button className="btn-soft" onClick={() => handleCardYes(card)}>
                          {card.yesLabel}
                        </button>
                        <button
                          className="btn-soft dodge-btn"
                          style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
                          onMouseEnter={() => card.dodgeNo && handleCardNo(card)}
                          onClick={() => handleCardNo(card)}
                        >
                          {card.noLabel}
                        </button>
                      </div>
                      {cardReplies[card.id] && <div className="fun-reply">{cardReplies[card.id]}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 4. THINGS I NEVER SAID */}
          <section id="unsaid" className="section-block unsaid-section">
            <div className="container">
              <div className="section-header">
                <span className="section-kicker">From the Heart</span>
                <h2 className="section-heading">Some things deserve to be said.</h2>
              </div>

              <div className="stationery-sheet">
                <span className="stationery-corner tl" aria-hidden="true">🌸</span>
                <span className="stationery-corner tr" aria-hidden="true">🌿</span>
                <span className="stationery-corner bl" aria-hidden="true">🌷</span>
                <span className="stationery-corner br" aria-hidden="true">🌼</span>

                {UNSAID_PARAGRAPHS.map((para, idx) => (
                  <p
                    key={idx}
                    data-index={idx}
                    ref={(el) => { paraRefs.current[idx] = el; }}
                    className={`unsaid-para ${visibleParas[idx] ? 'visible' : ''}`}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* 5. NEW REPLACEMENT: NASRA'S LITTLE PLAYGROUND (3 INTERACTIVE EXPERIENCES) */}
          <section id="playground" className="section-block playground-section">
            <div className="container">
              <div className="section-header">
                <span className="section-kicker">Interactive Mini-Universe</span>
                <h2 className="section-heading">Nasra&apos;s Little Playground 🎮🌷</h2>
                <p className="section-sub">
                  Three little birthday experiences built just for you — catch petals, shake the magic star jar, or grow your own midnight flower meadow.
                </p>
              </div>

              <div className="playground-tabs">
                <button
                  className={`playground-tab ${playgroundTab === 'catcher' ? 'active' : ''}`}
                  onClick={() => setPlaygroundTab('catcher')}
                >
                  <Gamepad2 size={18} /> Petal Catcher Game
                </button>
                <button
                  className={`playground-tab ${playgroundTab === 'jar' ? 'active' : ''}`}
                  onClick={() => setPlaygroundTab('jar')}
                >
                  <Wand2 size={18} /> Starlight Wishing Jar
                </button>
                <button
                  className={`playground-tab ${playgroundTab === 'garden' ? 'active' : ''}`}
                  onClick={() => setPlaygroundTab('garden')}
                >
                  <Flower2 size={18} /> Plant a Live Garden
                </button>
              </div>

              <div className="playground-card">
                {playgroundTab === 'catcher' && <PetalCatcherGame onCelebrate={triggerPetalBurst} />}
                {playgroundTab === 'jar' && <StarlightJar onCelebrate={triggerPetalBurst} />}
                {playgroundTab === 'garden' && <BloomGarden onCelebrate={triggerPetalBurst} />}
              </div>
            </div>
          </section>

          {/* 6. NEW YEAR + BIRTHDAY */}
          <section className="section-block newyear-section">
            <FireworksCanvas />
            <button
              className="secret-star-btn"
              onClick={triggerSecretStar}
              title="A mysterious twinkling star..."
              aria-label="Hidden surprise star"
            >
              ✦
            </button>

            <div className="container newyear-content">
              <div className="section-header" style={{ marginBottom: '2rem' }}>
                <span className="section-kicker">✨ Double Celebration ✨</span>
                <h2 className="section-heading">A new year begins, and so does another chapter of you.</h2>
              </div>

              <div className="calendar-card">
                <div className="calendar-top">JANUARY</div>
                <div className="calendar-day">01</div>
                <div className="calendar-sub">New Year &amp; Nasra Day 🌷</div>
              </div>

              <p className="newyear-msg">
                “While the whole world welcomes a new year, I get to celebrate someone who makes this year a little more special.”
              </p>
              <p className="newyear-wish">
                May this year bring you unexpected happiness, unforgettable memories, exciting opportunities, and countless reasons to smile.
              </p>
              <span className="fireworks-hint">✨ Tap anywhere in the night sky to launch extra fireworks ✨</span>
            </div>
          </section>

          {/* 7. FINAL LETTER */}
          <section id="letter" className="section-block letter-section">
            <div className="container">
              <div className="section-header">
                <span className="section-kicker">Sealed With Appreciation</span>
                <h2 className="section-heading">Before you leave, one last thing...</h2>
              </div>

              {!showLetter ? (
                <div className="envelope-stage">
                  <div
                    className={`vintage-envelope ${envelopeOpen ? 'open' : ''}`}
                    onClick={handleOpenLetter}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenLetter();
                      }
                    }}
                    aria-label="Open final birthday letter"
                  >
                    <div className="vintage-envelope-flap" />
                    <div className="wax-seal-final">B ♡</div>
                    <div className="pressed-flowers-deco" aria-hidden="true">
                      <span>🌸</span><span>🌿</span><span>🌷</span>
                    </div>
                    <div className="vintage-envelope-body">For Nasra — January 1st</div>
                  </div>
                  <button className="btn-primary" onClick={handleOpenLetter}>Open your letter 💌</button>
                </div>
              ) : (
                <article className="letter-paper">
                  <div className="letter-top-bloom" aria-hidden="true">🌸 🌷 💌 🌷 🌸</div>
                  <div className="letter-body">
                    {LETTER_PARAGRAPHS.map((p, idx) => <p key={idx}>{p}</p>)}
                  </div>
                  <div className="letter-signoff">
                    <div>With lots of best wishes,</div>
                    <div>From your Bannu ♡</div>
                  </div>
                </article>
              )}
            </div>
          </section>

          {/* FOOTER */}
          <footer className="site-footer">
            <div className="surprises-counter">
              <Gift size={16} />
              <span>Hidden Surprises Found: {secretCount} / 3</span>
            </div>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.95rem' }}>
              Made with flowers, terrible jokes, and genuine appreciation — From Bannu to Nasra 🌷
            </p>
            <button className="sneaky-btn" onClick={triggerSneakySecret}>
              psst... do not click this tiny button 👀
            </button>
          </footer>
        </>
      )}

      {/* WISH MODAL */}
      {wishModalOpen && (
        <div className="modal-backdrop" onClick={() => setWishModalOpen(false)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wish-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="modal-close" onClick={() => setWishModalOpen(false)} aria-label="Close">
              <X size={18} />
            </button>
            {!wishSent ? (
              <>
                <div style={{ fontSize: '2.4rem', marginBottom: '0.4rem' }}>✨🌷🌟</div>
                <h3 id="wish-modal-title" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem', color: 'var(--pink-deep)' }}>
                  Make a Birthday Wish
                </h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.95rem', marginTop: '0.4rem' }}>
                  Type a secret wish for your new year and send it up into the stars (it stays completely private!).
                </p>
                <form
                  className="wish-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setWishSent(true);
                    triggerPetalBurst(['🌟', '✨', '🌷', '💫', '💛']);
                  }}
                >
                  <input
                    type="text"
                    className="wish-input"
                    placeholder="Write your birthday wish here..."
                    value={wishText}
                    onChange={(e) => setWishText(e.target.value)}
                    required
                    autoFocus
                    maxLength={240}
                  />
                  <button className="btn-primary" type="submit">
                    Send Wish to the Stars ✨
                  </button>
                </form>
              </>
            ) : (
              <>
                <div style={{ fontSize: '2.8rem', marginBottom: '0.5rem' }}>🌠🌸✨</div>
                <h3 style={{ fontFamily: 'var(--font-script)', fontSize: '2.3rem', color: 'var(--pink-deep)' }}>
                  Wish Sent!
                </h3>
                <p style={{ color: 'var(--ink)', margin: '0.75rem 0 1.4rem' }}>
                  May every single quiet wish in your heart find its way to you this year, Nasra. 🌷
                </p>
                <button type="button" className="btn-soft" onClick={() => setWishModalOpen(false)}>
                  <Heart size={16} /> Back to the Celebration
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* FINAL SURPRISE MODAL */}
      {finalJokeOpen && (
        <div className="modal-backdrop" onClick={() => setFinalJokeOpen(false)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="final-surprise-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="modal-close" onClick={() => setFinalJokeOpen(false)} aria-label="Close">
              <X size={18} />
            </button>
            <div style={{ fontSize: '2.6rem', marginBottom: '0.5rem' }}>😭🌷💀</div>
            <h3 id="final-surprise-title" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--pink-deep)' }}>
              You thought the website was over? NAHHH 😭
            </h3>
            <p style={{ color: 'var(--ink)', margin: '1rem 0 1.4rem', fontSize: '1.05rem' }}>
              That&apos;s it... unless Bannu decides to make another 27 sections. 💀🌷
            </p>
            <button className="btn-primary" onClick={() => setFinalJokeOpen(false)}>
              Okay fine, Happy Birthday again! 🎀
            </button>
          </div>
        </div>
      )}

      {secretToast && <div className="secret-toast" role="status" aria-live="polite">{secretToast}</div>}
    </>
  );
}