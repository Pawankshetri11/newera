import React from 'react';
import { createRoot } from 'react-dom/client';
import OriginalHero from './OriginalHero.jsx';
import ScrollyStory from './ScrollyStory.jsx';

createRoot(document.getElementById('root')).render(
  <>
    <OriginalHero />
    <ScrollyStory />
  </>
);
