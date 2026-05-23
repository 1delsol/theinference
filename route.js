*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --orange: #C8490A;
  --blue: #1B4F8A;
  --green: #1A6B3C;
  --black: #0D0D0B;
  --white: #FAFAF7;
  --ink: #1A1A18;
  --ink-muted: #5C5C58;
  --ink-faint: #9C9C96;
  --border: #D8D4CC;
  --border-strong: #0D0D0B;
  --surface: #F2EFE8;

  --font-headline: var(--font-playfair), 'Georgia', 'Times New Roman', serif;
  --font-body: var(--font-source-serif), 'Georgia', serif;
  --font-ui: 'Franklin Gothic Medium', 'Arial Narrow', -apple-system, sans-serif;

  --max-width: 1100px;
  --reading-width: 700px;
}

html {
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: var(--white);
  color: var(--ink);
}

body {
  background: var(--white);
  min-height: 100vh;
}

button { font-family: inherit; cursor: pointer; }
a { color: inherit; text-decoration: none; }
img { display: block; width: 100%; object-fit: cover; }

.sr-only {
  position: absolute; width: 1px; height: 1px;
  padding: 0; margin: -1px; overflow: hidden;
  clip: rect(0,0,0,0); white-space: nowrap; border-width: 0;
}
