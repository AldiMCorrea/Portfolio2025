import './AuralixCredit.css';

// "Created by Auralix" credit, shared by the portfolio and Aerial Experience.
function AuralixCredit({ spanish = false, tagline = true }) {
  return (
    <div className="hx-p">
      <a className="hx" href={`https://auralixstudio.com/${spanish ? '?lang=es' : ''}`} target="_blank" rel="noopener noreferrer">
        <span className="hx-by">
          {spanish ? 'Creado por' : 'Created by'}
          <svg viewBox="-2 -4 680 110" width="124" height="20" fill="none" strokeWidth="12" strokeMiterlimit="10" role="img" aria-label="Auralix"><path stroke="currentColor" d="M6 98L44 14L82 98M118 0V58Q118 94 153 94Q188 94 188 58V0M224 100V6H264Q292 6 292 33Q292 60 264 60H224M260 60L294 100M328 98L366 14L404 98M440 0V94H496M528 0V100M570 4L609.58 50L570 96"/><path className="hx-x" d="M670 4L630.42 50L670 96"/></svg>
        </span>
        {tagline && (
          <span className="hx-ad">
            {spanish ? '¿También necesitás un website para tu negocio?' : 'Need a website for your business too?'}
          </span>
        )}
      </a>
    </div>
  );
}

export default AuralixCredit;
