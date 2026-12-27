import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { getPageFromPath } from './data/siteContent.ts';
import './index.css';

const container = document.getElementById('root')!;
const initialPage = getPageFromPath(window.location.pathname);

if (container.hasChildNodes()) {
  hydrateRoot(container, <App initialPage={initialPage} />);
} else {
  createRoot(container).render(<App initialPage={initialPage} />);
}
