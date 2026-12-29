import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { initFrontendSentry, captureFrontendError } from './lib/sentry.js';
import { initMarketing } from './lib/marketing.js';
import './styles.css';
import './experience.css';
import './ui21st.css';

initFrontendSentry();
initMarketing();

class Boundary extends React.Component {
  state = { err: null };
  static getDerivedStateFromError(err) { return { err }; }
  componentDidCatch(err, info) {
    captureFrontendError(err, { source: 'react.error_boundary', componentStack: info?.componentStack?.slice(0, 800) });
  }
  render() {
    return this.state.err ? (
      <div className="wrap section" style={{ maxWidth: 560 }}>
        <img src="/brand/logo-light.webp" alt="emirattest.com" style={{ height: 38, marginBottom: 18 }} />
        <h1>Temporary display issue</h1>
        <p className="muted">Our engineering team has been notified automatically. Please reload or return to the homepage.</p>
        <p className="tiny muted">{String(this.state.err.message)}</p>
        <div className="row gap-s mt">
          <button type="button" className="btn" onClick={() => window.location.reload()}>Reload page</button>
          <a className="btn secondary" href="/">Return to homepage</a>
        </div>
      </div>
    ) : this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <Boundary>
    <App />
  </Boundary>
);
