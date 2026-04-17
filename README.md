# cyberart

Full-screen animated ASCII art in the browser. Each animation has a unique, persistent URL. Hit refresh for a new one.

![demo](demo.gif)

## Run

```
npm install
npm start
```

Open `http://localhost:3000`. You'll be redirected to a random animation like `/cosmic-wave` or `/neon-flux`.

## Features

- 24 procedural animations (matrix, plasma, fire, starfield, fractal, galaxy, lightning, metaballs, voronoi, mandala, and more)
- Per-character color rendering on HTML5 Canvas
- 15 color palettes (Neon, Inferno, Cyberpunk, Vaporwave, etc.)
- Seeded PRNG: same URL always produces the same animation
- Settings menu via the `π` button: speed, font size, palette, glow, fullscreen
- 2500 possible URL slugs (adjective-noun combos)

## Deploy

Docker:

```
docker build -t cyberart .
docker run -p 3000:3000 cyberart
```

Set `PORT` env var to change the listen port.

## Config

All configuration is done in-browser via the `π` menu. Nothing persists server-side.

## License

ISC
