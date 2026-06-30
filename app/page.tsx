import Image from "next/image";

export default function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');

        *, *::before, *::after { 
          box-sizing: border-box; 
          margin: 0; 
          padding: 0; 
        }

        body {
          font-family: 'Inter', sans-serif;
          background-color: #0b31ad;
          overflow: hidden;
          color: #ffffff;
        }

        .portfolio-wrapper {
          position: relative;
          width: 100vw;
          height: 100vh;
          display: flex;
          align-items: center; /* Centers vertically */
        }

        /* ── Text Layer on the Left ── */
        .text-layer {
          position: absolute;
          left: 10%; /* Placed cleanly on the left side */
          display: flex;
          flex-direction: column;
        }

        .solid-text {
          font-size: clamp(80px, 12vw, 180px);
          font-weight: 900;
          color: #c8ff00;
          line-height: 0.82;
          letter-spacing: -0.05em;
        }

        .badge-container {
          position: relative;
          z-index: 10;
          margin-top: 10px;
          margin-bottom: 2px;
          margin-left: 8px;
        }

        .badge {
          display: inline-block;
          background: #c8ff00;
          color: #0b31ad;
          font-size: clamp(16px, 2.5vw, 32px);
          font-weight: 800;
          padding: 8px 28px;
          border-radius: 999px;
          transform: rotate(-5deg);
          letter-spacing: -0.02em;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15); /* Adds a little pop */
        }

        .outline-text {
          font-size: clamp(80px, 12vw, 180px);
          font-weight: 900;
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.4); /* Thin, subtle white outline */
          line-height: 0.82;
          letter-spacing: -0.05em;
        }

        /* ── Image Layer (The Guy) ── */
        .guy-container {
          position: absolute;
          bottom: 0;
          left: 26%; /* Moved to perfectly touch/overlap the text */
          height: 90vh; /* Scaled to look realistic */
          z-index: 20; /* Placed in front of the text */
          pointer-events: none;
          display: flex;
          align-items: flex-end;
        }

        .guy-img {
          height: 100%;
          width: auto;
          object-fit: contain;
          object-position: bottom;
          /* Shadow to separate him from the background */
          filter: drop-shadow(-10px 10px 30px rgba(0, 0, 0, 0.3));
        }

        @media (max-width: 768px) {
          .text-layer {
            left: 50%;
            transform: translateX(-50%);
            align-items: center;
          }
          .solid-text, .outline-text {
            text-align: center;
          }
          .badge-container {
            margin-left: 0;
          }
        }
      `}</style>

      <main className="portfolio-wrapper">
        <div className="text-layer">
          <div className="solid-text">
            <div>Port</div>
            <div>folio</div>
          </div>
          
          <div className="badge-container">
            <div className="badge">flutter developer</div>
          </div>
          
          <div className="outline-text">
            <div>Port</div>
            <div>folio</div>
          </div>
        </div>
        
        <div className="guy-container">
          <Image
            src="/images/WhatsApp Image 2026-06-24 at 3.41.20 PM 1.png"
            alt="Profile"
            width={800}
            height={1200}
            className="guy-img"
            style={{ width: 'auto', height: '100%' }}
            priority
          />
        </div>
      </main>
    </>
  );
}
