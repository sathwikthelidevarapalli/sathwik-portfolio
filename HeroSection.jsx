'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const bgVideoRef = useRef(null);
  const heroRef = useRef(null);
  const projectsRef = useRef(null);
  const nameRef = useRef(null);
  const taglineRef = useRef(null);
  const subtitleRef = useRef(null);
  const controlsRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  const profileLinks = [
    { label: 'GitHub', href: 'https://github.com/sathwikthelidevarapalli' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sathwik-thelidevarapalli-346b71337/' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/238w1a12i7/' },
    { label: 'GFG', href: 'https://www.geeksforgeeks.org/profile/238w1a12i7' },
  ];

  const projectCards = [
    {
      title: 'Agro AI',
      subtitle: 'Crop recommendation',
      href: 'https://github.com/sathwikthelidevarapalli/AgroMind-AI',
      accent: 'AA',
    },
    {
      title: 'AI Swift Visa',
      subtitle: 'FastAPI + RAG',
      href: 'https://github.com/sathwikthelidevarapalli/ai_swift_visa_screening_test',
      accent: 'SV',
    },
    {
      title: 'Swastik',
      subtitle: 'Event organizer',
      href: 'https://github.com/sathwikthelidevarapalli/swastik_app',
      accent: 'SW',
    },
    {
      title: 'Emotion ID',
      subtitle: 'Speech emotion AI',
      href: 'https://github.com/sathwikthelidevarapalli/-Emotion-Identification-Speech-Emotion-Recognition-',
      accent: 'EI',
    },
  ];

  const resumeRows = [
    {
      label: 'Education',
      value: 'B.Tech in Information Technology, VRSEC, Andhra Pradesh | CGPA 8.0/10 | 2023 - 2027',
    },
    {
      label: 'Experience',
      value:
        'Infosys Springboard AI Intern in 2024 and current AIML Research Intern at IIIT Hyderabad focused on speech signal processing and feature extraction.',
    },
    {
      label: 'Projects',
      value: 'AI Swift Visa, Swastik, AgroMind-AI, and Emotion Identification',
      links: [
        {
          label: 'AI Swift Visa',
          href: 'https://github.com/sathwikthelidevarapalli/ai_swift_visa_screening_test',
        },
        { label: 'Swastik', href: 'https://github.com/sathwikthelidevarapalli/swastik_app' },
        { label: 'AgroMind-AI', href: 'https://github.com/sathwikthelidevarapalli/AgroMind-AI' },
        {
          label: 'Emotion ID',
          href: 'https://github.com/sathwikthelidevarapalli/-Emotion-Identification-Speech-Emotion-Recognition-',
        },
      ],
    },
    {
      label: 'Skills',
      value:
        'Python, C, OOP, DSA, FastAPI, REST APIs, MongoDB, MySQL, RAG, vector embeddings, semantic search, Git, GitHub, Excel, AI tools, Windows, Ubuntu',
    },
    {
      label: 'Certifications',
      value:
        'AWS Certified Cloud Practitioner, IBM SkillsBuild Introduction to Generative AI, Deloitte Technology Job Simulation, Deloitte Data Analytics Job Simulation, Infosys Springboard Internship 6.0',
      links: [
        { label: 'Certificate Drive', href: 'https://drive.google.com/drive/folders/1BVxBrW3oiH72DL08rJXyBeXY5y3CVjMg?usp=sharing' },
      ],
    },
    {
      label: 'Hackathons',
      value:
        'CBIT 24-Hour Hackathon with AgroMind-AI and Cognizant Technoverse Hackathon 2026',
    },
    {
      label: 'Contact',
      value: 'sathwik.16112005@gmail.com | +91-9346389355',
      links: [{ label: 'Email', href: 'mailto:sathwik.16112005@gmail.com' }],
    },
  ];

  /* ── Three.js Particle System ── */
  useEffect(() => {
    let animFrameId;
    let renderer, scene, camera, particlesMesh;

    const initThree = async () => {
      const THREE = await import('three');

      const canvas = canvasRef.current;
      if (!canvas) return;

      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100);
      camera.position.z = 4;

      /* Particles */
      const count = 320;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const sizes = new Float32Array(count);

      const orangeColor = new THREE.Color('#ff6b1a');
      const whiteColor = new THREE.Color('#f5f0ea');
      const dimOrange = new THREE.Color('#cc4400');

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 14;
        positions[i3 + 1] = (Math.random() - 0.5) * 10;
        positions[i3 + 2] = (Math.random() - 0.5) * 6;

        const roll = Math.random();
        const c = roll < 0.45 ? orangeColor : roll < 0.72 ? whiteColor : dimOrange;
        colors[i3] = c.r;
        colors[i3 + 1] = c.g;
        colors[i3 + 2] = c.b;

        sizes[i] = Math.random() * 3.5 + 0.8;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

      const mat = new THREE.PointsMaterial({
        size: 0.035,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      particlesMesh = new THREE.Points(geo, mat);
      scene.add(particlesMesh);

      let mouseX = 0, mouseY = 0;
      const onMouse = (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 0.6;
      };
      window.addEventListener('mousemove', onMouse);

      const onResize = () => {
        if (!canvas) return;
        const w = canvas.offsetWidth, h = canvas.offsetHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      window.addEventListener('resize', onResize);

      const timer = new THREE.Timer();
      const tick = (timestamp) => {
        timer.update(timestamp);
        const t = timer.getElapsed();
        particlesMesh.rotation.y = t * 0.018 + mouseX * 0.3;
        particlesMesh.rotation.x = t * 0.009 + mouseY * 0.15;

        const pos = geo.attributes.position.array;
        for (let i = 0; i < count; i++) {
          const i3 = i * 3;
          pos[i3 + 1] += Math.sin(t * 0.4 + i * 0.22) * 0.0008;
        }
        geo.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
        animFrameId = requestAnimationFrame(tick);
      };
      tick();

      return () => {
        window.removeEventListener('mousemove', onMouse);
        window.removeEventListener('resize', onResize);
      };
    };

    initThree();
    return () => {
      if (animFrameId) cancelAnimationFrame(animFrameId);
      if (renderer) renderer.dispose();
    };
  }, []);

  /* ── GSAP Entrance Animations ── */
  useEffect(() => {
    const runGSAP = async () => {
      const { gsap } = await import('gsap');

      const tl = gsap.timeline({ delay: 0.25 });

      /* Name letters split */
      const nameEl = nameRef.current;
      if (nameEl) {
        const text = nameEl.textContent;
        nameEl.innerHTML = text
          .split('')
          .map((ch) =>
            ch === ' '
              ? '<span style="display:inline-block;width:0.35em">&nbsp;</span>'
              : `<span class="char" style="display:inline-block;transform:translateY(110px);opacity:0">${ch}</span>`
          )
          .join('');

        tl.to(nameEl.querySelectorAll('.char'), {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.032,
          ease: 'expo.out',
        }, 0.1);
      }

      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'expo.out' },
        0.4
      );

      tl.fromTo(
        subtitleRef.current?.children ? [...subtitleRef.current.children] : [],
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'expo.out' },
        0.6
      );

      tl.fromTo(
        controlsRef.current,
        { opacity: 0, scale: 0.92, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'back.out(1.7)' },
        0.85
      );

      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' },
        1.1
      );

      /* Continuous scroll indicator bob */
      gsap.to(scrollIndicatorRef.current, {
        y: 8,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 2,
      });
    };

    runGSAP();
  }, []);

  useEffect(() => {
    const revealTargets = document.querySelectorAll('[data-reveal]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealVisible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    revealTargets.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  /* ── Video Controls ── */
  const handlePlayPause = () => {
    const v = videoRef.current;
    const bv = bgVideoRef.current;
    if (!v) return;
    if (isPlaying) {
      v.pause();
      bv?.pause();
    } else {
      v.play();
      bv?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleMuteToggle = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !isMuted;
    v.muted = nextMuted;
    v.volume = nextMuted ? 0 : 1;

    if (!nextMuted && v.paused) {
      v.play().catch(() => {});
      bgVideoRef.current?.play().catch(() => {});
    }

    setIsMuted(nextMuted);
  };

  useEffect(() => {
    const mainVideo = videoRef.current;
    const backgroundVideo = bgVideoRef.current;

    if (mainVideo) {
      mainVideo.muted = isMuted;
      mainVideo.volume = isMuted ? 0 : 1;
    }

    if (backgroundVideo) {
      backgroundVideo.muted = true;
      backgroundVideo.volume = 0;
    }
  }, [isMuted]);

  const subtitles = [
    'B.Tech IT @ VRSEC',
    'AI Intern · Infosys Springboard',
    'AIML Research Intern · IIIT Hyderabad',
    'FastAPI · RAG · Semantic Search',
  ];

  const scrollToProjects = () => {
    projectsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero} ref={heroRef}>
        {/* ── Ambient Background Video ── */}
        <div className={styles.bgVideoWrap}>
          <video
            ref={bgVideoRef}
            className={styles.bgVideo}
            src="/intro.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className={styles.bgOverlay} />
        </div>

        {/* ── Three.js Canvas ── */}
        <canvas ref={canvasRef} className={styles.particleCanvas} />

        {/* ── Cinematic Vignette ── */}
        <div className={styles.vignette} />

        {/* ── Main Video (foreground) ── */}
        <div className={styles.videoStage}>
          <div className={styles.videoFrame}>
            <div className={styles.videoGlow} />
            <video
              ref={videoRef}
              className={styles.mainVideo}
              src="/intro.mp4"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="auto"
            />
            <div className={styles.videoInnerVignette} />
          </div>
        </div>

        {/* ── Top-Right Eyebrow ── */}
        <div className={styles.eyebrow} ref={taglineRef}>
          <span className={styles.dot} />
          AI&nbsp;&nbsp;·&nbsp;&nbsp;Backend&nbsp;&nbsp;·&nbsp;&nbsp;Machine Learning
          <span className={styles.dot} />
        </div>

        {/* ── Bottom Name + Subtitle ── */}
        <div className={styles.nameBlock}>
          <h1 className={styles.name} ref={nameRef}>
            Sathwik Thelidevarapalli
          </h1>
          <div className={styles.subtitles} ref={subtitleRef}>
            {subtitles.map((s) => (
              <span key={s} className={styles.subtitlePill}>
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* ── Glassmorphism Controls ── */}
        <div className={styles.controls} ref={controlsRef}>
          <button
            className={styles.ctrlBtn}
            onClick={handlePlayPause}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <rect x="5" y="3" width="4" height="18" rx="1" />
                <rect x="15" y="3" width="4" height="18" rx="1" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            )}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <div className={styles.ctrlDivider} />

          <button
            className={styles.ctrlBtn}
            onClick={handleMuteToggle}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <line x1="23" y1="9" x2="17" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="17" y1="9" x2="23" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            )}
            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>
        </div>

        {/* ── Scroll Indicator ── */}
        <button className={styles.scrollIndicator} ref={scrollIndicatorRef} onClick={scrollToProjects}>
          <div className={styles.scrollTrack}>
            <div className={styles.scrollThumb} />
          </div>
          <span className={styles.scrollLabel}>Scroll</span>
        </button>

        {/* ── Side Stats ── */}
        <div className={styles.sideStats}>
          {[
            { val: '2', label: 'Internships' },
            { val: '4', label: 'Projects' },
            { val: '5+', label: 'Certifications' },
          ].map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statVal}>{s.val}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.projectsSection} ref={projectsRef} id="projects">
        <div className={styles.projectsIntro}>
          <p className={styles.projectsKicker}>Resume line</p>
          <h2 className={styles.projectsTitle}>Project icons first, details below.</h2>
          <p className={styles.projectsText}>
            Scroll down to open the project cards first. Click any project icon to go straight to its GitHub repository.
          </p>
        </div>

        <div className={styles.projectStrip}>
          {projectCards.map((project) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className={styles.projectCard}
              data-reveal
              aria-label={`Open ${project.title} GitHub repository`}
            >
              <span className={styles.projectIcon}>{project.accent}</span>
              <span className={styles.projectMeta}>
                <span className={styles.projectTitle}>{project.title}</span>
                <span className={styles.projectSubtitle}>{project.subtitle}</span>
              </span>
              <span className={styles.projectArrow}>↗</span>
            </a>
          ))}
        </div>

        <div className={styles.resumeLine}>
          {resumeRows.map((row) => (
            <article key={row.label} className={styles.resumeRow} data-reveal>
              <div className={styles.resumeLabelColumn}>
                <span className={styles.resumeIndex}>/</span>
                <span className={styles.resumeLabel}>{row.label}</span>
              </div>
              <div className={styles.resumeBody}>
                <p className={styles.resumeValue}>{row.value}</p>
                {row.links ? (
                  <div className={styles.linkChips}>
                    {row.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.linkChip}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className={styles.projectsFooter} data-reveal>
          <div>
            <span className={styles.footerLabel}>Profiles</span>
            <p className={styles.footerValue}>GitHub · LinkedIn · LeetCode · GFG</p>
          </div>
          <div className={styles.linkChips}>
            {profileLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className={styles.linkChip}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
