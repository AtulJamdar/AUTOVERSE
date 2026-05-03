import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--av-black)', borderTop: '1px solid var(--av-border)', padding: '3rem 0 1.5rem' }}>
      <div className="container">
        <div className="row g-4 mb-4">
          <div className="col-md-4">
            <h5 className="mb-2" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: '1.6rem' }}>
              AUTO<span className="text-accent">VERSE</span>
            </h5>
            <p style={{ color: 'var(--av-muted)', fontSize: '0.9rem', fontWeight: 300 }}>
              Experience the future of driving. Premium vehicles crafted for those who demand more.
            </p>
          </div>
          <div className="col-md-2">
            <p className="av-section-label mb-2">Navigate</p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {[['/', 'Home'], ['/cars', 'Models'], ['/signup', 'Register']].map(([to, label]) => (
                <li key={to} className="mb-1">
                  <Link to={to} style={{ color: 'var(--av-muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}
                    onMouseOver={e => e.target.style.color = 'var(--av-white)'}
                    onMouseOut={e => e.target.style.color = 'var(--av-muted)'}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-3">
            <p className="av-section-label mb-2">Contact</p>
            <p style={{ color: 'var(--av-muted)', fontSize: '0.9rem' }}>
              <i className="bi bi-envelope me-2 text-accent"></i>info@autoverse.com<br />
              <i className="bi bi-telephone me-2 text-accent"></i>+1 800 AUTOVERSE<br />
              <i className="bi bi-geo-alt me-2 text-accent"></i>123 Motor Drive, Auto City
            </p>
          </div>
          <div className="col-md-3">
            <p className="av-section-label mb-2">Follow</p>
            <div className="d-flex gap-3">
              {['instagram', 'twitter', 'linkedin', 'youtube'].map(s => (
                <a key={s} href="#" style={{ color: 'var(--av-muted)', fontSize: '1.3rem', transition: 'color 0.2s' }}
                  onMouseOver={e => e.target.style.color = 'var(--av-accent)'}
                  onMouseOut={e => e.target.style.color = 'var(--av-muted)'}>
                  <i className={`bi bi-${s}`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="av-divider" style={{ margin: '1.5rem 0 1rem' }} />
        <p style={{ color: 'var(--av-muted)', fontSize: '0.8rem', textAlign: 'center', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.1em' }}>
          © 2024 AUTOVERSE. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  )
}