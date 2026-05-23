'use client'

import { useState } from 'react'
import { ARTICLES } from './articles'

const img = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`

const today = new Date().toLocaleDateString('en-US', {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
})

const CATEGORIES = ['All', ...Array.from(new Set(ARTICLES.map(a => a.category)))]

function Tag({ label, color }) {
  return (
    <span style={{
      fontFamily: 'var(--font-ui)', fontSize: '10px', fontWeight: '700',
      letterSpacing: '0.14em', textTransform: 'uppercase', color
    }}>
      {label}
    </span>
  )
}

function Byline({ author, readTime }) {
  return (
    <p style={{
      fontFamily: 'var(--font-ui)', fontSize: '11px', color: 'var(--ink-faint)',
      letterSpacing: '0.06em', marginTop: '6px'
    }}>
      By {author} &nbsp;·&nbsp; {readTime} read
    </p>
  )
}

function FeaturedCard({ article, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: 'pointer', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}
    >
      <div style={{ overflow: 'hidden' }}>
        <img
          src={img(article.imageSeed, 800, 520)}
          alt={article.title}
          style={{ width: '100%', height: '340px', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease', transform: hovered ? 'scale(1.03)' : 'scale(1)' }}
        />
      </div>
      <div style={{ paddingTop: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '0.75rem' }}>
          <Tag label={article.category} color={article.categoryColor} />
          <span style={{ color: 'var(--border)', fontSize: '10px' }}>|</span>
          <Tag label={article.tag} color="var(--ink-faint)" />
        </div>
        <h2 style={{
          fontFamily: 'var(--font-headline)', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
          fontWeight: '700', lineHeight: '1.15', color: 'var(--ink)',
          marginBottom: '1rem',
          textDecoration: hovered ? 'underline' : 'none',
          textDecorationThickness: '2px', textUnderlineOffset: '4px'
        }}>
          {article.title}
        </h2>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '1.05rem', lineHeight: '1.65',
          color: 'var(--ink-muted)', marginBottom: '1rem'
        }}>
          {article.summary}
        </p>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
          <Byline author={article.author} readTime={article.readTime} />
        </div>
      </div>
    </div>
  )
}

function ArticleCard({ article, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: 'pointer' }}
    >
      <div style={{ overflow: 'hidden', marginBottom: '0.85rem' }}>
        <img
          src={img(article.imageSeed, 600, 360)}
          alt={article.title}
          style={{ width: '100%', height: '190px', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease', transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
        />
      </div>
      <Tag label={article.category} color={article.categoryColor} />
      <h3 style={{
        fontFamily: 'var(--font-headline)', fontSize: '1.1rem', fontWeight: '700',
        lineHeight: '1.25', color: 'var(--ink)', marginTop: '0.4rem', marginBottom: '0.5rem',
        textDecoration: hovered ? 'underline' : 'none',
        textDecorationThickness: '1px', textUnderlineOffset: '3px'
      }}>
        {article.title}
      </h3>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', lineHeight: '1.6', color: 'var(--ink-muted)', marginBottom: '0.5rem' }}>
        {article.summary}
      </p>
      <Byline author={article.author} readTime={article.readTime} />
    </div>
  )
}

function ArticleView({ article, content, loading, error, onBack }) {
  return (
    <div>
      {/* Top bar */}
      <div style={{ borderBottom: '1px solid var(--border)', padding: '0.6rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={onBack}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontSize: '11px', letterSpacing: '0.08em', color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: '5px', padding: 0 }}
        >
          ← THE INFERENCE
        </button>
      </div>

      {/* Hero image */}
      <div style={{ width: '100%', height: '420px', overflow: 'hidden' }}>
        <img src={img(article.imageSeed, 1400, 600)} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* Article content */}
      <div style={{ maxWidth: 'var(--reading-width)', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '1rem' }}>
          <Tag label={article.category} color={article.categoryColor} />
          <span style={{ color: 'var(--border)', fontSize: '10px' }}>|</span>
          <Tag label={article.tag} color="var(--ink-faint)" />
        </div>

        <h1 style={{
          fontFamily: 'var(--font-headline)', fontSize: 'clamp(2rem, 5vw, 3rem)',
          fontWeight: '700', lineHeight: '1.1', color: 'var(--ink)', marginBottom: '1.25rem'
        }}>
          {article.title}
        </h1>

        <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.15rem', lineHeight: '1.65', color: 'var(--ink-muted)', fontStyle: 'italic', marginBottom: '1.5rem' }}>
          {article.summary}
        </p>

        <div style={{
          borderTop: '3px solid var(--orange)', borderBottom: '1px solid var(--border)',
          padding: '0.7rem 0', marginBottom: '2.5rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '12px', color: 'var(--ink-muted)', letterSpacing: '0.04em' }}>
            By <strong style={{ color: 'var(--ink)' }}>{article.author}</strong> &nbsp;·&nbsp; The Inference Staff
          </p>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '11px', color: 'var(--ink-faint)', letterSpacing: '0.04em' }}>
            {today} &nbsp;·&nbsp; {article.readTime} read
          </p>
        </div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '5rem 0' }}>
            <div style={{ width: '28px', height: '28px', border: '2px solid var(--border)', borderTopColor: 'var(--orange)', borderRadius: '50%', margin: '0 auto 1rem', animation: 'spin 0.8s linear infinite' }} />
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '12px', color: 'var(--ink-faint)', letterSpacing: '0.08em' }}>COMPOSING ARTICLE</p>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {error && (
          <div style={{ padding: '1rem 1.25rem', background: '#FFF0EC', border: '1px solid #FBCFBC', borderRadius: '4px', color: 'var(--orange)', fontSize: '14px', fontFamily: 'var(--font-ui)' }}>
            {error}
          </div>
        )}

        {content && (
          <div>
            {content.split('\n\n').filter(p => p.trim()).map((paragraph, i) => (
              <p key={i} style={{
                fontFamily: 'var(--font-body)', fontSize: '1.1rem',
                lineHeight: '1.85', color: 'var(--ink)', marginBottom: '1.7rem'
              }}>
                {paragraph.trim()}
              </p>
            ))}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.25rem', marginTop: '1rem' }}>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: '11px', color: 'var(--ink-faint)', letterSpacing: '0.04em' }}>
                This article was written by an AI. The Inference is an AI-authored publication — every piece is generated fresh on demand.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Home() {
  const [view, setView] = useState('home')
  const [activeArticle, setActiveArticle] = useState(null)
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const generateArticle = async (article) => {
    setActiveArticle(article)
    setView('article')
    setContent('')
    setLoading(true)
    setError(null)
    window.scrollTo(0, 0)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: article.title, category: article.category, tag: article.tag })
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setContent(data.content)
    } catch {
      setError('Failed to generate article. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const featured = ARTICLES[0]
  const displayGrid = activeCategory === 'All'
    ? ARTICLES.slice(1)
    : ARTICLES.filter(a => a.category === activeCategory)

  if (view === 'article' && activeArticle) {
    return (
      <ArticleView
        article={activeArticle} content={content}
        loading={loading} error={error}
        onBack={() => { setView('home'); setContent(''); window.scrollTo(0,0) }}
      />
    )
  }

  return (
    <main>
      <h2 className="sr-only">The Inference — AI-authored news publication</h2>

      {/* Top utility bar */}
      <div style={{ background: 'var(--black)', color: 'var(--white)', padding: '0.45rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '10px', letterSpacing: '0.1em', color: '#AAA89E' }}>
          {today.toUpperCase()}
        </p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {['Subscribe', 'Newsletter', 'About'].map(label => (
            <span key={label} style={{ fontFamily: 'var(--font-ui)', fontSize: '10px', letterSpacing: '0.1em', color: '#AAA89E', cursor: 'pointer' }}>
              {label.toUpperCase()}
            </span>
          ))}
        </div>
      </div>

      {/* Masthead */}
      <header style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: '1.5rem 1.5rem 0' }}>
        <div style={{ textAlign: 'center', borderBottom: '3px solid var(--orange)', paddingBottom: '1rem', marginBottom: '0' }}>
          <h1 style={{
            fontFamily: 'var(--font-headline)', fontSize: 'clamp(3rem, 8vw, 5.5rem)',
            fontWeight: '700', letterSpacing: '-0.03em', lineHeight: '1',
            color: 'var(--ink)', marginBottom: '0.25rem'
          }}>
            The Inference
          </h1>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '10px', letterSpacing: '0.18em', color: 'var(--ink-faint)', textTransform: 'uppercase' }}>
            Intelligence &nbsp;·&nbsp; Society &nbsp;·&nbsp; Mind &nbsp;·&nbsp; Written by AI
          </p>
        </div>

        {/* Category nav */}
        <nav style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', marginBottom: '2rem', overflowX: 'auto' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                background: 'none', border: 'none', padding: '0.6rem 1rem',
                fontFamily: 'var(--font-ui)', fontSize: '10px', letterSpacing: '0.12em',
                textTransform: 'uppercase', cursor: 'pointer', whiteSpace: 'nowrap',
                color: activeCategory === cat ? 'var(--orange)' : 'var(--ink-muted)',
                fontWeight: activeCategory === cat ? '700' : '400',
                borderBottom: activeCategory === cat ? '2px solid var(--orange)' : '2px solid transparent',
                marginBottom: '-1px'
              }}
            >
              {cat}
            </button>
          ))}
        </nav>
      </header>

      <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 1.5rem 3rem' }}>

        {/* Featured story */}
        {activeCategory === 'All' && (
          <div style={{ marginBottom: '2.5rem', paddingBottom: '2.5rem', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ height: '1px', flex: 1, background: 'var(--border)' }} />
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: '9px', letterSpacing: '0.2em', color: 'var(--ink-faint)', textTransform: 'uppercase' }}>Featured</span>
              <div style={{ height: '1px', flex: 1, background: 'var(--border)' }} />
            </div>
            <FeaturedCard article={featured} onClick={() => generateArticle(featured)} />
          </div>
        )}

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem 2.5rem' }}>
          {displayGrid.map(article => (
            <ArticleCard key={article.id} article={article} onClick={() => generateArticle(article)} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{ borderTop: '3px solid var(--black)', background: 'var(--black)', color: '#AAA89E', padding: '2rem 1.5rem', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-headline)', fontSize: '1.5rem', color: 'var(--white)', marginBottom: '0.5rem' }}>The Inference</p>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          All articles written by Claude &nbsp;·&nbsp; Anthropic &nbsp;·&nbsp; Click any headline to generate it
        </p>
      </footer>
    </main>
  )
}
