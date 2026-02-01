"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Script from "next/script";
import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], weight: ["400", "600", "700", "800"] });

// CONFIGURAÇÃO DO CHECKOUT DIGISTORE24
const CHECKOUT_URL = "https://www.digistore24.com/product/YOUR_PRODUCT_ID";

const PORTUGUESE_NAMES = [
  "Ana Silva", "João Santos", "Maria Ferreira", "Pedro Costa", "Inês Oliveira",
  "Tiago Martins", "Filipa Rodrigues", "Ricardo Sousa", "Sofia Fernandes", "Diogo Gonçalves",
  "Marta Gomes", "André Lopes", "Sara Marques", "Gonçalo Alves", "Daniela Ribeiro",
  "Nuno Pinto", "Rita Carvalho", "Francisco Teixeira", "Bárbara Moreira", "Vasco Correia"
];

const PORTUGUESE_CITIES = [
  "Lisboa", "Porto", "Coimbra", "Braga", "Faro", "Setúbal", "Évora", "Viseu",
  "Aveiro", "Guimarães", "Leiria", "Funchal", "Ponta Delgada", "Cascais", "Sintra",
  "Vila Nova de Gaia", "Matosinhos", "Almada", "Amadora", "Beja"
];

const REVIEW_IMAGES = [
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8bf2c987-69f8-4b4f-9fd0-3c552cd9e8e6/1-1769732527104.webp?width=600&height=1000&resize=contain",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8bf2c987-69f8-4b4f-9fd0-3c552cd9e8e6/2-1769732527237.webp?width=600&height=1000&resize=contain",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8bf2c987-69f8-4b4f-9fd0-3c552cd9e8e6/3-1769732527240.webp?width=600&height=1000&resize=contain",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8bf2c987-69f8-4b4f-9fd0-3c552cd9e8e6/4-1769732527242.webp?width=600&height=1000&resize=contain",
];

const SUCCESS_IMAGES = [
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8bf2c987-69f8-4b4f-9fd0-3c552cd9e8e6/SaveClip.App_416377070_937454887326841_1098819714231419717_n-1769825167323.jpg?width=600&height=800&resize=cover",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8bf2c987-69f8-4b4f-9fd0-3c552cd9e8e6/SaveClip.App_471731098_18121881739408622_3732622632234603022_n-1769825167338.jpg?width=600&height=800&resize=cover",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/8bf2c987-69f8-4b4f-9fd0-3c552cd9e8e6/SaveClip.App_471753750_18121983763408622_6338530389467719916_n-1769825167378.jpg?width=600&height=800&resize=cover",
];

export default function Home() {
  const [notification, setNotification] = useState<{ name: string; city: string; visible: boolean }>({
    name: "",
    city: "",
    visible: false
  });

  const [carouselIndex, setCarouselIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const carouselTrackRef = useRef<HTMLDivElement>(null);

  const showRandomNotification = useCallback(() => {
    const randomName = PORTUGUESE_NAMES[Math.floor(Math.random() * PORTUGUESE_NAMES.length)];
    const randomCity = PORTUGUESE_CITIES[Math.floor(Math.random() * PORTUGUESE_CITIES.length)];
    
    setNotification({ name: randomName, city: randomCity, visible: true });

    setTimeout(() => {
      setNotification(prev => ({ ...prev, visible: false }));
      const restDelay = Math.floor(Math.random() * (10000 - 8000 + 1) + 8000);
      setTimeout(showRandomNotification, restDelay);
    }, 5000);
  }, []);

  useEffect(() => {
    const initialTimer = setTimeout(showRandomNotification, 8000);
    return () => clearTimeout(initialTimer);
  }, [showRandomNotification]);

  useEffect(() => {
    let player: any;

    const initPlayer = () => {
      // @ts-ignore
      player = new window.YT.Player('youtube-player', {
        videoId: 'KR-Vg_cTtk0',
        playerVars: {
          autoplay: 1,
          mute: 0,
          loop: 1,
          playlist: 'KR-Vg_cTtk0',
          playsinline: 1,
          modestbranding: 1,
          rel: 0,
          controls: 1
        },
        events: {
          onReady: (event: any) => {
            event.target.setVolume(50);
            event.target.playVideo();
          },
          onStateChange: (event: any) => {
            if (event.data === -1) {
              event.target.playVideo();
            }
          }
        }
      });
    };

    if (!window.YT || !window.YT.Player) {
      // @ts-ignore
      window.onYouTubeIframeAPIReady = initPlayer;
      if (!document.getElementById('youtube-api')) {
        const tag = document.createElement('script');
        tag.id = 'youtube-api';
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      }
    } else {
      initPlayer();
    }

    const handleFirstInteraction = () => {
      if (player && player.playVideo) {
        player.playVideo();
        player.unMute();
        player.setVolume(50);
      }
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('click', handleFirstInteraction);
    };

    window.addEventListener('touchstart', handleFirstInteraction);
    window.addEventListener('click', handleFirstInteraction);

    return () => {
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('click', handleFirstInteraction);
    };
  }, []);

  const handleNextCarousel = () => {
    setCarouselIndex(prev => Math.min(REVIEW_IMAGES.length - 1, prev + 1));
  };

  const handlePrevCarousel = () => {
    setCarouselIndex(prev => Math.max(0, prev - 1));
  };

  const initCheckout = () => {
    // @ts-ignore
    if (window.fbq) {
      // @ts-ignore
      window.fbq('track', 'InitiateCheckout', {
        currency: 'EUR',
        value: 29.90
      });
    }
    window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: CHECKOUT_URL } }, "*");
  };

  return (
    <>
      <Script
        id="fb-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window,document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '3758939537746940');
            fbq('track', 'PageView');
            fbq('track', 'ViewContent');
          `,
        }}
      />
      <Script src="https://kit.fontawesome.com/f5b4559bdd.js" strategy="lazyOnload" crossOrigin="anonymous" />

      <style dangerouslySetInnerHTML={{ __html: `
        :root {
            --bg-main: #05050a;
            --bg-section: #0c0c14;
            --bg-soft: #111118;
            --primary: #ffb300;
            --primary-soft: #ffde7a;
            --accent: #ff6a00;
            --accent-soft: #ff8a33;
            --text-main: #f5f5f5;
            --text-muted: #a2a2b8;
            --border-soft: #2a2a37;
            --success: #00c853;
            --radius-lg: 18px;
            --radius-pill: 999px;
            --shadow-strong: 0 20px 60px rgba(0, 0, 0, 0.7);
            --transition-fast: 0.2s ease-out;
        }

        .video-container {
            width: 100%;
            max-width: 400px;
            aspect-ratio: 9 / 16;
            background: #000;
            border-radius: var(--radius-lg);
            border: 1px solid var(--border-soft);
            box-shadow: var(--shadow-strong);
            margin: 1.5rem auto 2.5rem;
            overflow: hidden;
            position: relative;
        }

        .video-container iframe {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border: none;
        }

        body {
            background: radial-gradient(circle at top, #161624 0, #05050a 45%, #020308 80%);
            color: var(--text-main);
            line-height: 1.5;
            margin: 0;
            padding: 0;
            max-width: 100%;
            overflow-x: hidden;
        }

        .container {
            width: 100%;
            max-width: 1120px;
            margin: 0 auto;
            padding: 0 1.5rem;
        }

        .hero {
            padding: 3.5rem 2.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-flow: column nowrap;
        }

        .hero-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.25rem 0.75rem;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.08);
            font-size: 0.78rem;
            color: var(--text-muted);
            margin-bottom: 1rem;
        }

        .hero-badge span {
            color: var(--primary-soft);
            font-weight: 600;
        }

        .hero-title {
            text-align: center;
            font-size: clamp(2.3rem, 4vw, 3.4rem);
            font-weight: 800;
            margin-bottom: 0.75rem;
        }

        .hero-title span {
            background: linear-gradient(120deg, var(--primary-soft), var(--accent-soft));
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

        .hero-subtitle {
            text-align: center;
            font-size: 1rem;
            color: var(--text-muted);
            max-width: 480px;
            margin-bottom: 1.5rem;
        }

        .hero-subtitle span {
            color: white;
            font-weight: bold;
        }

        .btn-main {
            padding: 0.9rem 1.8rem;
            border-radius: var(--radius-pill);
            border: none;
            background: #1EC05A;
            color: #050509;
            font-weight: 700;
            font-size: 0.98rem;
            display: inline-flex;
            align-items: center;
            gap: 0.6rem;
            cursor: pointer;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6);
            transition: transform var(--transition-fast), box-shadow var(--transition-fast);
            text-transform: uppercase;
        }

        .btn-main:hover {
            transform: translateY(-1px);
            box-shadow: 0 22px 60px rgba(0, 0, 0, 0.85);
        }

        section {
            padding: 2.75rem 0;
        }

        .section-header {
            max-width: 640px;
            margin: 0 auto 2rem;
            text-align: center;
        }

        .section-title {
            font-size: 1.7rem;
            font-weight: 700;
            margin-bottom: 0.3rem;
        }

        .section-subtitle {
            font-size: 0.95rem;
            color: var(--text-muted);
        }

        .bullet-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
            gap: 1.6rem;
        }

        .bullet-card {
            background: var(--bg-section);
            border-radius: var(--radius-lg);
            border: 1px solid var(--border-soft);
            padding: 1.4rem 1.3rem;
            font-size: 0.9rem;
            color: var(--text-muted);
        }

        .bullet-card h3 {
            font-size: 1rem;
            margin-bottom: 0.6rem;
            color: var(--text-main);
        }

        .bullet-card ul {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 0.35rem;
            font-size: 0.88rem;
        }

        .bullet-card ul li {
            display: flex;
            gap: 0.4rem;
            align-items: flex-start;
        }

        .bullet-card ul li i {
            color: var(--primary);
            font-size: 0.8rem;
            margin-top: 0.15rem;
        }

        .bonus-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 1.5rem;
        }

        .bonus-card {
            background: var(--bg-section);
            border-radius: var(--radius-lg);
            border: 1px dashed rgba(255, 179, 0, 0.6);
            padding: 1.3rem 1.2rem;
            font-size: 0.88rem;
            color: var(--text-muted);
            position: relative;
        }

        .bonus-pill {
            position: absolute;
            top: 0.9rem;
            right: 1rem;
            font-size: 0.7rem;
            padding: 0.18rem 0.6rem;
            border-radius: 999px;
            background: rgba(255, 179, 0, 0.15);
            color: var(--primary-soft);
            border: 1px solid rgba(255, 179, 0, 0.4);
        }

        .bonus-card h3 {
            font-size: 0.98rem;
            margin-bottom: 0.4rem;
            max-width: 80%;
            color: var(--text-main);
        }

        .pricing {
            background: radial-gradient(circle at top, #17172a, #05050a);
            border-radius: 24px;
            border: 1px solid rgba(255, 255, 255, 0.08);
            padding: 2rem 1.6rem;
            box-shadow: var(--shadow-strong);
            max-width: 540px;
            margin: 0 auto;
            text-align: center;
        }

        .pricing-compare {
            font-size: 0.85rem;
            color: var(--text-muted);
            margin-bottom: 0.3rem;
        }

        .pricing-compare del {
            color: #77778a;
        }

        .pricing-value {
            font-size: 2.1rem;
            font-weight: 800;
            color: var(--primary-soft);
            margin-bottom: 0.2rem;
        }

        .pricing-note {
            font-size: 0.86rem;
            color: var(--text-muted);
            margin-bottom: 1rem;
        }

        .faq-item {
            border-radius: var(--radius-lg);
            border: 1px solid var(--border-soft);
            margin-bottom: 0.7rem;
            background: var(--bg-section);
            overflow: hidden;
        }

        .faq-question {
            padding: 0.9rem 1rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: pointer;
            font-size: 0.9rem;
        }

        .faq-answer {
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.2s ease-out;
            padding: 0 1rem;
            font-size: 0.86rem;
            color: var(--text-muted);
        }

        .faq-answer.open {
            max-height: 500px;
        }

        .faq-answer-inner {
            padding-bottom: 0.9rem;
            padding-top: 0.15rem;
        }

        .carousel {
            position: relative;
            overflow: hidden;
            border-radius: var(--radius-lg);
            background: var(--bg-section);
            border: 1px solid var(--border-soft);
            padding: 1rem 2.5rem;
        }

        .carousel-track {
            display: flex;
            gap: 1rem;
            transition: transform 0.4s ease;
        }

        .carousel-item {
            min-width: 240px;
            max-width: 320px;
            border-radius: 16px;
            overflow: hidden;
            background: #000;
        }

        .carousel-item img {
            width: 100%;
            height: auto;
            display: block;
        }

        .carousel-arrow {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            border: none;
            background: rgba(0, 0, 0, 0.6);
            color: #fff;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 1;
        }

        .carousel-arrow.left { left: 0.5rem; }
        .carousel-arrow.right { right: 0.5rem; }

        .reviews-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;
        }

        .review-card {
            background: var(--bg-section);
            border-radius: var(--radius-lg);
            border: 1px solid var(--border-soft);
            padding: 1.2rem;
            font-size: 0.9rem;
        }

        .review-header {
            display: flex;
            align-items: center;
            gap: 0.8rem;
            margin-bottom: 0.6rem;
        }

        .review-avatar {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--primary), var(--accent));
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            color: #050509;
        }

        .review-tag {
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
            padding: 0.15rem 0.6rem;
            border-radius: 999px;
            background: rgba(0, 200, 83, 0.08);
            color: #8bf7b5;
            font-size: 0.74rem;
            margin-top: 0.2rem;
        }

        .review-stars {
            color: #ffb300;
            font-size: 0.8rem;
            margin-bottom: 0.4rem;
        }

        .guarantee-wrapper {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1.4rem;
        }

        .guarantee-badge {
            width: 160px;
            height: 160px;
            border-radius: 50%;
            background: radial-gradient(circle at 30% 20%, #2d7dff, #0b2a80);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 18px 60px rgba(0, 0, 0, 0.7);
            position: relative;
        }

        .guarantee-badge::before {
            content: '';
            position: absolute;
            inset: 10px;
            border-radius: 50%;
            border: 2px solid rgba(255, 255, 255, 0.18);
        }

        .guarantee-badge span {
            font-size: 3.2rem;
            font-weight: 800;
            color: #ffffff;
        }

        .guarantee-text {
            text-align: center;
            max-width: 420px;
        }

        .guarantee-text h3 {
            font-size: 1.2rem;
            margin-bottom: 0.4rem;
        }

        .anchor-details {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 8px;
            text-align: left;
            max-width: 360px;
            margin: 0.6rem auto 1.4rem;
            padding: 0;
        }

        .anchor-details li {
            padding: 8px;
            width: 100%;
            border-radius: 7px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            background-color: #00c85315;
            font-size: 0.86rem;
        }

        .anchor-details li i {
            color: var(--success);
            margin-right: 5px;
        }

        .schools-carousel {
            display: flex;
            align-items: center;
            gap: 1.5rem;
            overflow: hidden;
            position: relative;
        }

        .schools-track {
            display: flex;
            gap: 2rem;
            animation: scroll-logos 50s linear infinite;
        }

        .school-logo {
            width: 120px;
            height: 40px;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.08);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.8rem;
            color: var(--text-muted);
            overflow: hidden;
        }

        @keyframes scroll-logos {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }

        footer {
            border-top: 1px solid rgba(255, 255, 255, 0.07);
            padding: 1.5rem 0 2rem;
            font-size: 0.78rem;
            color: var(--text-muted);
            text-align: center;
        }

        .sales-notification {
            position: fixed;
            bottom: 20px;
            left: 20px;
            background: rgba(12, 12, 20, 0.95);
            border: 1px solid var(--border-soft);
            padding: 0.8rem 1.2rem;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 1rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            z-index: 1000;
            transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            transform: translateX(-120%);
            opacity: 0;
            max-width: 320px;
        }

        .sales-notification.visible {
            transform: translateX(0);
            opacity: 1;
        }

        .sales-notification .icon {
            width: 40px;
            height: 40px;
            background: var(--success);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            flex-shrink: 0;
            font-size: 1.2rem;
        }

        .sales-notification .content {
            font-size: 0.85rem;
            line-height: 1.4;
        }

        .sales-notification .content strong {
            color: white;
        }

        .sales-notification .content span {
            color: var(--success);
            font-weight: 600;
        }

        @media (max-width: 600px) {
            .sales-notification {
                bottom: 10px;
                left: 10px;
                right: 10px;
                max-width: none;
            }
        }
      ` }} />

      <main className={inter.className}>
        <section className="hero">
          <div className="hero-badge">
            <span>🎁 Estuda uma vez, passa com regras válidas por anos.</span>
          </div>
          <h1 className="hero-title">Aprovado no Código à Primeira — Ou <span>Seu Dinheiro de Volta</span></h1>
          <p className="hero-subtitle">
            O método <span>passo a passo</span> que mais de <span>1747 portugueses</span> usaram para passar no <span>IMT em até 14 dias</span> (sem stress, sem decorar sinais e nem pagar mensalidades intermináveis)
          </p>

          <div className="video-container">
            <div id="youtube-player" style={{ width: '100%', height: '100%' }}></div>
          </div>

          <div className="pricing">
            <div className="hero-badge">
              <i className="fa-solid fa-bolt" aria-hidden="true"></i>
              <span>OFERTA LIMITADA -89,12% OFF.</span>
            </div>
            <p className="pricing-compare">
              De <del>275,00€</del> por apenas 3x de
            </p>
            <p className="pricing-value">9,96€</p>
            <p className="pricing-note" style={{ color: "#00c853" }}>💰 Economize 245,10€</p>

            <button className="btn-main" onClick={initCheckout}>
              <span>QUERO COMEÇAR HOJE - ÚLTIMAS VAGAS</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </button>
            <ul style={{ display: "flex", justifyContent: "center", gap: "5px", flexFlow: "row nowrap", listStyle: "none", fontSize: "0.8rem", color: "#a2a2b8", marginTop: "1rem" }}>
              <li><span>🛡️Seguro</span></li>
              <li><span>⚡Imediato</span></li>
              <li><span>⏱️Garantia</span></li>
            </ul>
          </div>
        </section>

        <section id="sec-prova-social-prints">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Avaliações dos Alunos</h2>
              <p className="section-subtitle">
                Deixa de imaginar o resultado e vê o que quem já usou o método diz depois de passar no exame.
              </p>
            </div>

            <div className="carousel">
              <button className="carousel-arrow left" onClick={handlePrevCarousel}>
                <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
              </button>
              <div 
                className="carousel-track" 
                ref={carouselTrackRef}
                style={{ transform: `translateX(-${carouselIndex * (carouselTrackRef.current?.children[0] as HTMLElement)?.offsetWidth + carouselIndex * 16 || 0}px)` }}
              >
                {REVIEW_IMAGES.map((src, i) => (
                  <div key={i} className="carousel-item">
                    <Image src={src} alt={`Review ${i + 1}`} width={320} height={560} priority={i === 0} loading={i === 0 ? "eager" : "lazy"} />
                  </div>
                ))}
              </div>
              <button className="carousel-arrow right" onClick={handleNextCarousel}>
                <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
              </button>
            </div>
          </div>

          <div style={{ textAlign: "center", width: "100%", marginTop: "1.8rem" }}>
            <button className="btn-main" onClick={initCheckout}>
              APROVEITAR OFERTA AGORA
            </button>
          </div>
        </section>

        <section>
          <div className="container">
            <div style={{ marginBottom: "2rem", textAlign: "center" }}>
              <h2 className="section-title">Segredo Revelado</h2>
              <p className="section-subtitle">
                A mesma <strong>técnica</strong> que os aprovados usam para <strong>passar no IMT</strong>.
              </p>
            </div>

            <div className="bullet-grid">
              <div className="bullet-card">
                <h3>Serve para ti se…</h3>
                <ul>
                  <li><i className="fa-solid fa-check" aria-hidden="true"></i><span>Estás a começar do zero e não sabes por onde pegar no Código da Estrada.</span></li>
                  <li><i className="fa-solid fa-check" aria-hidden="true"></i><span>Já reprovaste 1 ou mais vezes e precisas de entender onde estás a errar.</span></li>
                  <li><i className="fa-solid fa-check" aria-hidden="true"></i><span>Tens pouco tempo por dia e precisas de um plano simples de seguir.</span></li>
                </ul>
              </div>
              <div className="bullet-card">
                <h3>Não é para ti se…</h3>
                <ul>
                  <li><i className="fa-solid fa-xmark" style={{ color: "#ff4d4f" }} aria-hidden="true"></i><span>Queres atalhos ilegais ou “macetes” para enganar o exame.</span></li>
                  <li><i className="fa-solid fa-xmark" style={{ color: "#ff4d4f" }} aria-hidden="true"></i><span>Não estás disposto a separar pelo menos 20–30 minutos por dia.</span></li>
                  <li><i className="fa-solid fa-xmark" style={{ color: "#ff4d4f" }} aria-hidden="true"></i><span>Preferes continuar só a decorar testes sem entender as perguntas.</span></li>
                </ul>
              </div>
            </div>
          </div>

          <div style={{ textAlign: "center", width: "100%", marginTop: "1.8rem" }}>
            <button className="btn-main" onClick={initCheckout}>
              QUERO MEU ACESSO COM DESCONTO
            </button>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Bónus Inclusos</h2>
              <p className="section-subtitle">
                Para além do Método passo a passo principal, recebes extras pensados para acelerar a revisão e organizar o teu plano até ao dia do exame.
              </p>
            </div>

            <div className="bonus-grid">
              <div className="bonus-card">
                <span className="bonus-pill">Bónus 1</span>
                <h3>Checklist “PASSO A PASSO IMT”</h3>
                <p>Lista direta dos temas mais confusos e que mais reprovam. Usa‑a na semana do exame para garantir que nada ficou de fora.</p>
              </div>
              <div className="bonus-card">
                <span className="bonus-pill">Bónus 2</span>
                <h3>Plano de Treino de 30 dias</h3>
                <p>Roteiro diário para seguires e pedires o teu exame após 29 dias. Marca os dias concluídos e vê o progresso a acontecer.</p>
              </div>
              <div className="bonus-card">
                <span className="bonus-pill">Bónus 3</span>
                <h3>Atualizações do PDF até 2026</h3>
                <p>Recebes a nova version do material com já as atualizações do IMT para 2026 sem pagar nada a mais.</p>
              </div>
            </div>
          </div>

          <div style={{ textAlign: "center", width: "100%", marginTop: "1.8rem" }}>
            <button className="btn-main" onClick={initCheckout}>
              GARANTIR MINHA VAGA AGORA
            </button>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Cansado dos Problemas?</h2>
              <p className="section-subtitle">
                Se alguma destas situações é tua, o problema não é inteligência. É falta de método e direção.
              </p>
            </div>

            <div className="bullet-grid">
              <div className="bullet-card">
                <h3>O que mais reprova</h3>
                <ul>
                  <li><i className="fa-solid fa-triangle-exclamation" aria-hidden="true"></i><span>Interpreta mal perguntas e perde detalhes importantes.</span></li>
                  <li><i className="fa-solid fa-triangle-exclamation" aria-hidden="true"></i><span>Confunde exceções e casos especiais que o IMT adora cobrar.</span></li>
                  <li><i className="fa-solid fa-triangle-exclamation" aria-hidden="true"></i><span>Estuda horas, mas não sabe se está a focar no que realmente cai.</span></li>
                </ul>
              </div>
              <div className="bullet-card">
                <h3>Como o método corrige isso</h3>
                <ul>
                  <li><i className="fa-solid fa-check" aria-hidden="true"></i><span>Transforma o conteúdo num sistema com ordem clara de estudo.</span></li>
                  <li><i className="fa-solid fa-check" aria-hidden="true"></i><span>Mostra padrões de perguntas que o IMT repete o tempo todo.</span></li>
                  <li><i className="fa-solid fa-check" aria-hidden="true"></i><span>Organiza armadilhas reais para chegarem familiares no dia do exame.</span></li>
                </ul>
              </div>
            </div>
          </div>

          <div style={{ textAlign: "center", width: "100%", marginTop: "1.8rem" }}>
            <button className="btn-main" onClick={initCheckout}>
              QUERO PASSAR NO EXAME AGORA
            </button>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Como funciona na prática</h2>
              <p className="section-subtitle">
                Nada de complicar. Em poucos passos já estás a estudar com direção e foco.
              </p>
            </div>

            <div className="bullet-grid">
              <div className="bullet-card">
                <h3>1. Recebes o Material no email</h3>
                <ul>
                  <li><i className="fa-solid fa-envelope-open-text" aria-hidden="true"></i><span>Pagamento confirmado, o acesso chega em segundos na tua caixa de entrada.</span></li>
                  <li><i className="fa-solid fa-mobile-screen" aria-hidden="true"></i><span>Lê no telemóvel, tablet ou computador, onde for mais prático.</span></li>
                </ul>
              </div>
              <div className="bullet-card">
                <h3>2. Segues o plano de 30 dias</h3>
                <ul>
                  <li><i className="fa-solid fa-calendar-check" aria-hidden="true"></i><span>Cada dia com atividades curtas: ler, treinar, revisar.</span></li>
                  <li><i className="fa-solid fa-clock" aria-hidden="true"></i><span>Pensa em blocos de 20–30 minutos, sem precisar viver na escola de condução.</span></li>
                </ul>
              </div>
              <div className="bullet-card">
                <h3>3. Aplicas nos teus testes</h3>
                <ul>
                  <li><i className="fa-solid fa-clipboard-check" aria-hidden="true"></i><span>Usa o método junto das plataformas de testes que já fazes.</span></li>
                  <li><i className="fa-solid fa-flag-checkered" aria-hidden="true"></i><span>Chegas ao exame a reconhecer padrões, não a rezar pela sorte.</span></li>
                </ul>
              </div>
            </div>

            <div style={{ textAlign: "center", width: "100%", marginTop: "1.8rem" }}>
              <button className="btn-main" onClick={initCheckout}>
                <i className="fa-solid fa-shield-heart" aria-hidden="true"></i>
                QUERO TESTAR AGORA - RISCO ZERO
              </button>
            </div>
          </div>
        </section>

        <section id="sec-garantia">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Testa durante 7 dias, sem risco</h2>
              <p className="section-subtitle">
                Se não fizer sentido para ti, se não sentires que estás a entender melhor as perguntas, basta pedir reembolso dentro do prazo.
              </p>
            </div>

            <div className="guarantee-wrapper">
              <div className="guarantee-badge"><span>7</span></div>
              <div className="guarantee-text">
                <h3>Garantia incondicional de 7 dias</h3>
                <p>
                  Usa o método, segue o plano, testa nas tuas questões reais. Se, por qualquer motivo, achares que não valeu a pena, enviamos o teu dinheiro de volta. Sem letras pequeninas, sem interrogatório.
                </p>
              </div>

              <button className="btn-main" onClick={initCheckout}>
                <i className="fa-solid fa-shield-heart" aria-hidden="true"></i>
                QUERO TESTAR AGORA - RISCO ZERO
              </button>
            </div>
          </div>
        </section>

        <section id="pricing">
          <div className="container">
            <div className="section-header">
              <div className="hero-badge">
                <span>🎁 OFERTA ESPECIAL -89,12%</span>
              </div>
              <h2 className="section-title">Oportunidade Única</h2>
              <p className="section-subtitle">
                Reprovar custa taxas, tempo e novas aulas. Ter um método claro custa menos e continua contigo mesmo depois de passares.
              </p>
            </div>

            <div className="pricing">
              <p className="pricing-compare">
                De <del>275,00€</del> por apenas 3x de
              </p>
              <p className="pricing-value">9,96€</p>
              <p className="pricing-note" style={{ color: "#00c853" }}>💰 Economize 245,10€</p>

              <ul className="anchor-details">
                <li>
                  <div><i className="fa-solid fa-check" aria-hidden="true"></i><span>Material de Estudo Completo</span></div>
                  <div><del>97,00€</del></div>
                </li>
                <li>
                  <div><i className="fa-solid fa-check" aria-hidden="true"></i><span>Plano de Treino de 30 dias</span></div>
                  <div><del>67,00€</del></div>
                </li>
                <li>
                  <div><i className="fa-solid fa-check" aria-hidden="true"></i><span>Armadilhas do IMT (25 pegadinhas)</span></div>
                  <div><del>47,00€</del></div>
                </li>
                <li>
                  <div><i className="fa-solid fa-check" aria-hidden="true"></i><span>Checklist "PASSO A PASSO IMT"</span></div>
                  <div><del>27,00€</del></div>
                </li>
                <li>
                  <div><i className="fa-solid fa-check" aria-hidden="true"></i><span>Atualizações gratuitas 2026</span></div>
                  <div><del>37,00€</del></div>
                </li>
                <li>
                  <div><i className="fa-solid fa-shield-heart" aria-hidden="true"></i><span>Garantia incondicional de 7 dias</span></div>
                  <div style={{ color: "#00c853" }}>💰 Grátis</div>
                </li>
              </ul>

              <button className="btn-main" onClick={initCheckout}>
                <span>GARANTIR MEU ACESSO COM DESCONTO AGORA</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </button>
              <ul style={{ display: "flex", justifyContent: "center", gap: "5px", flexFlow: "row nowrap", listStyle: "none", fontSize: "0.8rem", color: "#a2a2b8", marginTop: "1rem" }}>
                <li><span>🛡️Seguro</span></li>
                <li><span>⚡Imediato</span></li>
                <li><span>⏱️Garantia</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section id="sec-prova-social-cards">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Histórias de Sucesso</h2>
              <p className="section-subtitle">Pessoas comuns que passaram no IMT.</p>
            </div>

            <div className="reviews-grid">
              <div className="review-card">
                <div className="review-header">
                  <div className="review-avatar">B</div>
                  <div className="review-meta">
                    <strong>Beatriz Mendes</strong>
                    <span>Lisboa</span>
                    <div className="review-tag"><i className="fa-solid fa-circle-check" aria-hidden="true"></i>Aprovada</div>
                  </div>
                </div>
                <div className="review-stars">
                  {[...Array(5)].map((_, i) => <i key={i} className="fa-solid fa-star" aria-hidden="true"></i>)}
                </div>
                <p>"Gostei muito. É mais simples, mais prático, mais direto. Muito mais fácil do que ler aquele livro BEM GRANDE."</p>
                <div style={{ fontSize: "0.75rem", color: "#a2a2b8", marginTop: "0.4rem" }}>Publicado recentemente</div>
              </div>

              <div className="review-card">
                <div className="review-header">
                  <div className="review-avatar">T</div>
                  <div className="review-meta">
                    <strong>Tiago Afonso</strong>
                    <span>Porto</span>
                    <div className="review-tag"><i className="fa-solid fa-circle-check" aria-hidden="true"></i>Passei no exame!</div>
                  </div>
                </div>
                <div className="review-stars">
                  {[...Array(5)].map((_, i) => <i key={i} className="fa-solid fa-star" aria-hidden="true"></i>)}
                </div>
                <p>"Mano! Passei no exame. Juro mano. Usei o material do Highway Hack Instrutor Ivo. Parabéns pelo material!"</p>
                <div style={{ fontSize: "0.75rem", color: "#a2a2b8", marginTop: "0.4rem" }}>Publicado recentemente</div>
              </div>

              <div className="review-card">
                <div className="review-header">
                  <div className="review-avatar">M</div>
                  <div className="review-meta">
                    <strong>Miguel Oliveira</strong>
                    <span>Coimbra</span>
                    <div className="review-tag"><i className="fa-solid fa-circle-check" aria-hidden="true"></i>Experiência positiva</div>
                  </div>
                </div>
                <div className="review-stars">
                  {[...Array(5)].map((_, i) => <i key={i} className="fa-solid fa-star" aria-hidden="true"></i>)}
                </div>
                <p>"A minha experiência foi extremamente positiva. O conteúdo é claro, prático e fácil de entender, o que fez toda a diferença durante o aprendizado."</p>
                <div style={{ fontSize: "0.75rem", color: "#a2a2b8", marginTop: "0.4rem" }}>Publicado recentemente</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '2.5rem' }}>
              {SUCCESS_IMAGES.map((src, i) => (
                <div key={i} style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-strong)', position: 'relative', height: '360px' }}>
                  <Image src={src} alt={`Sucesso ${i + 1}`} fill style={{ objectFit: 'cover' }} loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          <div style={{ textAlign: "center", width: "100%", marginTop: "1.8rem" }}>
            <button className="btn-main" onClick={initCheckout}>
              APROVEITAR OFERTA AGORA
            </button>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Ainda com dúvidas?</h2>
              <p className="section-subtitle">Respostas diretas para as perguntas que mais aparecem antes de entrares.</p>
            </div>

            {[
              { q: "Serve para quem nunca estudou para o código?", a: "Sim. O método foi pensado tanto para iniciantes como para quem já está há meses a estudar sem sair do lugar." },
              { q: "Funciona se eu já reprovei?", a: "Sim. Vais entender justamente onde normalmente as pessoas erram e como corrigir a forma de pensar nas questões." },
              { q: "Quanto tempo preciso por dia?", a: "O plano de 30 dias foi criado para caber em rotina corrida, com blocos curtos de 20–30 minutos que podes adaptar." },
              { q: "Substitui a escola de condução?", a: "Não. A escola continua obrigatória para aulas e processo oficial. A Highway Hack Instrutor Ivo é um atalho inteligente no estudo teórico." },
              { q: "Como recebo acesso ao material?", a: "Depois de pagar, recebes um email com o PDF e bónus. É só clicar e começar a estudar pelo telemóvel ou computador." }
            ].map((item, i) => (
              <div key={i} className="faq-item">
                <div className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{item.q}</span>
                  <i className={`fa-solid ${openFaq === i ? 'fa-minus' : 'fa-plus'}`} aria-hidden="true"></i>
                </div>
                <div className={`faq-answer ${openFaq === i ? 'open' : ''}`}>
                  <div className="faq-answer-inner">{item.a}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Parceiros que já confiam no método</h2>
              <p className="section-subtitle">Algumas das escolas que já indicam o estudo guiado da Highway Hack Instrutor Ivo aos seus alunos.</p>
            </div>

            <div className="schools-carousel">
              <div className="schools-track">
                {["Segurança Máxima", "Neuropa", "Ecodrive", "Parque das Nações", "Moscavide", "AGILDRIVE", "Ilha Amarela", "Pero Pinheiro"].map((name, i) => (
                  <div key={i} className="school-logo">{name}</div>
                ))}
                {["Segurança Máxima", "Neuropa", "Ecodrive", "Parque das Nações", "Moscavide", "AGILDRIVE", "Ilha Amarela", "Pero Pinheiro"].map((name, i) => (
                  <div key={i + 8} className="school-logo">{name}</div>
                ))}
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "2rem" }}>
              <button className="btn-main" onClick={initCheckout}>
                <span>QUERO GARANTIR MEU ACESSO COM DESCONTO</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </section>
      </main>

      <div className={`sales-notification ${notification.visible ? 'visible' : ''}`}>
        <div className="icon">
          <i className="fa-solid fa-shopping-bag"></i>
        </div>
        <div className="content">
          <strong>{notification.name}</strong> de {notification.city} acabou de adquirir o <span>Highway Hack Instrutor Ivo</span>!
        </div>
      </div>

      <footer>
        <div className="container">
          © 2026 Highway Hack Instrutor Ivo · Material de estudo independente, não afiliado ao IMT.
        </div>
      </footer>
    </>
  );
}
