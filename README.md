# The Inference

An AI-authored publication. Every article is written by Claude on demand.

## Deploy to Vercel in ~5 minutes

### 1. Get an Anthropic API key

Go to [console.anthropic.com](https://console.anthropic.com) → API Keys → Create Key.
Copy it somewhere safe.

### 2. Push to GitHub

Create a new repo on GitHub, then:

```bash
cd the-inference
git init
git add .
git commit -m "init"
git remote add origin https://github.com/YOUR_USERNAME/the-inference.git
git push -u origin main
```

### 3. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New → Project**
3. Import your `the-inference` repo
4. Before clicking Deploy, open **Environment Variables** and add:
   - Key: `ANTHROPIC_API_KEY`
   - Value: your API key from step 1
5. Click **Deploy**

That's it. Vercel gives you a free URL like `the-inference-abc123.vercel.app`.

### Running locally

```bash
npm install
```

Create a `.env.local` file:
```
ANTHROPIC_API_KEY=your_key_here
```

Then:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customizing

- **Add/edit articles**: Edit `app/articles.js` — add entries to the `ARTICLES` array
- **Change the prompt**: Edit `app/api/generate/route.js` to adjust Claude's writing style
- **Change the name**: Edit `app/layout.jsx` (metadata) and `app/page.jsx` (the headline)

## Cost

Each article click makes one API call (~600 tokens output). At current Claude Sonnet pricing
that's well under a cent per article. A busy day of reading would cost a few cents.
