const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Funky memorable slug parts
const adjectives = [
  'cosmic','neon','fuzzy','groovy','radical','turbo','hyper','mega','ultra','zen',
  'funky','jazzy','crispy','wobbly','snappy','chunky','spicy','salty','fizzy','dizzy',
  'glitchy','pixel','retro','cyber','vapor','synth','laser','plasma','quantum','astral',
  'mystic','chaos','lucid','vivid','rapid','sonic','ionic','polar','solar','lunar',
  'toxic','magic','prism','ghost','dream','blaze','frost','storm','surge','pulse'
];

const nouns = [
  'wave','blob','worm','fish','rain','fire','loop','grid','maze','orb',
  'flux','vibe','riff','spin','coil','beam','void','glow','frog','moth',
  'crab','atom','node','cube','ring','helix','spark','drift','nova','echo',
  'bolt','wisp','tide','fern','vine','crow','lynx','wasp','reef','dusk',
  'mist','haze','foam','soot','bark','husk','kelp','moss','dune','cave'
];

function randomSlug() {
  const a = adjectives[Math.floor(Math.random() * adjectives.length)];
  const n = nouns[Math.floor(Math.random() * nouns.length)];
  return `${a}-${n}`;
}

// Root redirects to a random animation
app.get('/', (req, res) => {
  res.redirect('/' + randomSlug());
});

// Any slug serves the app (client-side uses the slug as seed)
app.get('/:slug', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'app.html'));
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`ascii art server running on port ${PORT}`);
});
