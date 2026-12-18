import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/hero-card.css';
import './styles/motion.css';
import './styles/zip-intro.css';
import './styles/responsive.css';
import './styles/studio.css';
import './styles/scroll-depth.css';
import './styles/panel-stage.css';
import './prototypes/showcase.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
