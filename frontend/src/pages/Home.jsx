import { Link } from 'react-router-dom'
import { useMemo } from 'react'

function Sparkline({ data = [], width = 120, height = 40, color = 'var(--accent)' }) {
  const pad = 4
  const xs = data.map((_, i) => i)
  const ys = data.map(v => v)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const sx = i => pad + (i / (xs.length - 1)) * (width - 2 * pad)
  const sy = y => height - pad - ((y - minY) / (maxY - minY || 1)) * (height - 2 * pad)
  const d = xs.map((i, idx) => `${idx === 0 ? 'M' : 'L'} ${sx(i)},${sy(ys[idx])}`).join(' ')
  return (
    <svg width={width} height={height} className="spark">
      <path d={d} fill="none" stroke={color} strokeWidth="2" />
    </svg>
  )
}

const mockSeries = n => Array.from({ length: n }, (_, i) => 100 + Math.sin(i / 2) * 3 + Math.cos(i / 5) * 2 + (i % 7 === 0 ? 1.5 : 0))

export default function Home() {
  const indices = useMemo(() => ([
    { name: 'NIFTY 50', value: 22350.2, change: +0.82, data: mockSeries(20) },
    { name: 'SENSEX', value: 73890.4, change: -0.15, data: mockSeries(20).map(v=>v-1) },
    { name: 'BANK NIFTY', value: 47610.9, change: +0.34, data: mockSeries(20).map(v=>v+1) }
  ]), [])

  const watchlist = useMemo(() => ([
    { ticker: 'RELIANCE', price: 2999.5, chg: +1.2, data: mockSeries(18) },
    { ticker: 'TCS', price: 4210.0, chg: -0.6, data: mockSeries(18).map(v=>v-1.2) },
    { ticker: 'INFY', price: 1630.2, chg: +0.9, data: mockSeries(18).map(v=>v+0.5) },
    { ticker: 'HDFCBANK', price: 1552.7, chg: -0.3, data: mockSeries(18) }
  ]), [])

  const gainers = useMemo(() => ([
    { t: 'ADANIENT', p: 3180.4, chg: +4.8 },
    { t: 'TITAN', p: 3625.6, chg: +3.2 },
    { t: 'LT', p: 3670.1, chg: +2.9 }
  ]), [])

  const losers = useMemo(() => ([
    { t: 'WIPRO', p: 478.9, chg: -2.4 },
    { t: 'HCLTECH', p: 1592.3, chg: -1.9 },
    { t: 'SBIN', p: 731.5, chg: -1.4 }
  ]), [])

  const news = useMemo(() => ([
    { id: 1, title: 'Markets open flat amid global cues', src: '' },
    { id: 2, title: 'Rupee gains against dollar on inflows', src: '' },
    { id: 3, title: 'Tech stocks rally on earnings optimism', src: '' }
  ]), [])

  const pnl = useMemo(() => ({ total: '₹12,45,320', today: '+₹12,450', pos: true, data: mockSeries(24) }), [])

  return (
    <div className="home-wrap">
      <main className="home-split">
        <div className="left">
        <div className="home-grid">
        <section className="card glass overview animate-in">
          <div className="ov-left">
            <div className="ov-title">Portfolio value</div>
            <div className="ov-value">{pnl.total}</div>
            <div className={'ov-pnl ' + (pnl.pos ? 'pos' : 'neg')}>{pnl.today} (1D)</div>
            <div className="ov-actions">
              <button className="btn">Buy</button>
              <button className="btn alt">Sell</button>
              <button className="btn alt">Add Alert</button>
            </div>
          </div>
          <div className="ov-right">
            <Sparkline data={pnl.data} width={260} height={90} />
          </div>
        </section>

        <section className="card glass indices animate-in">
          <div className="section-title">Live Indices</div>
          <div className="indices-grid">
            {indices.map(x => (
              <div key={x.name} className="idx-card hover-float">
                <div className="idx-name">{x.name}</div>
                <div className="idx-row">
                  <div className="idx-val">{x.value.toLocaleString()}</div>
                  <div className={'idx-chg ' + (x.change >= 0 ? 'pos' : 'neg')}>{x.change >= 0 ? '+' : ''}{x.change}%</div>
                </div>
                <Sparkline data={x.data} width={150} height={44} color={x.change>=0?'#22c55e':'#ef4444'} />
              </div>
            ))}
          </div>
        </section>

        <section className="card glass watchlist animate-in">
          <div className="section-title">Watchlist</div>
          <div className="watch-list">
            {watchlist.map(w => (
              <div key={w.ticker} className="watch-row">
                <div className="w-left">
                  <div className="w-ticker">{w.ticker}</div>
                  <div className={'w-chg ' + (w.chg>=0?'pos':'neg')}>{w.chg>=0?'+':''}{w.chg}%</div>
                </div>
                <div className="w-mid">
                  <Sparkline data={w.data} width={120} height={36} color={w.chg>=0?'#22c55e':'#ef4444'} />
                </div>
                <div className="w-right">
                  <div className="w-price">₹{w.price.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card glass movers animate-in">
          <div className="section-title">Top Gainers</div>
          <div className="mover-grid">
            {gainers.map(g => (
              <div key={g.t} className="mover-card pos hover-float">
                <div className="mvr-head">{g.t}</div>
                <div className="mvr-val">₹{g.p.toLocaleString()}</div>
                <div className="mvr-chg">+{g.chg}%</div>
              </div>
            ))}
          </div>
          <div className="section-title" style={{marginTop:'12px'}}>Top Losers</div>
          <div className="mover-grid">
            {losers.map(g => (
              <div key={g.t} className="mover-card neg hover-float">
                <div className="mvr-head">{g.t}</div>
                <div className="mvr-val">₹{g.p.toLocaleString()}</div>
                <div className="mvr-chg">{g.chg}%</div>
              </div>
            ))}
          </div>
        </section>

        <section className="card glass trending animate-in">
          <div className="section-title">Trending</div>
          <div className="trend-row">
            {['RELIANCE','TCS','INFY','ITC','LT','MARUTI','HDFCBANK'].map(t => (
              <div key={t} className="trend-card hover-float">{t}</div>
            ))}
          </div>
        </section>

        <section className="card glass news animate-in">
          <div className="section-title">Latest News</div>
          <div className="news-list">
            {news.map(n => (
              <div key={n.id} className="news-row">
                <div className="thumb"/>
                <div className="headline">{n.title}</div>
              </div>
            ))}
          </div>
        </section>
        </div>
        </div>
        <aside className="right">
          <section className="card glass animate-in">
            <div className="section-title">Asset Allocation</div>
            <div className="alloc-bar">
              <div className="alloc equity" style={{width:'62%'}}>Equity 62%</div>
              <div className="alloc etf" style={{width:'25%'}}>ETFs 25%</div>
              <div className="alloc cash" style={{width:'13%'}}>Cash 13%</div>
            </div>
          </section>
          <section className="card glass animate-in">
            <div className="section-title">Top Performing</div>
            <div className="metric-lg pos">RELIANCE +4.8%</div>
          </section>
          <section className="card glass animate-in">
            <div className="section-title">Worst Performing</div>
            <div className="metric-lg neg">WIPRO -2.4%</div>
          </section>
          <section className="card glass animate-in">
            <div className="section-title">Portfolio Beta</div>
            <div className="metric-sm">0.92</div>
          </section>
          <section className="card glass animate-in">
            <div className="section-title">CAGR</div>
            <div className="metric-sm pos">12.6%</div>
          </section>
          <section className="card glass animate-in">
            <div className="section-title">Risk Score</div>
            <div className="risk-meter">
              <svg width="120" height="80">
                <path d="M10 70 A50 50 0 0 1 110 70" stroke="rgba(255,255,255,.2)" strokeWidth="12" fill="none"/>
                <path d="M10 70 A50 50 0 0 1 85 25" stroke="#f59e0b" strokeWidth="12" fill="none" />
              </svg>
              <div className="risk-label">Medium</div>
            </div>
          </section>
        </aside>
      </main>

    </div>
  )
}
