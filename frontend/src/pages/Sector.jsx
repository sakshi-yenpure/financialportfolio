import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { API } from '../lib/api.js'

function LineChart({ data }) {
  if (!data || data.length === 0) return <div className="muted">No data</div>
  const padding = 20
  const w = 500, h = 200
  const xs = data.map((_, i) => i)
  const ys = data.map(d => d.value)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const scaleX = (i) => padding + (i / (xs.length - 1)) * (w - 2 * padding)
  const scaleY = (y) => h - padding - ((y - minY) / (maxY - minY || 1)) * (h - 2 * padding)
  const d = xs.map((i, idx) => `${idx === 0 ? 'M' : 'L'} ${scaleX(i)},${scaleY(ys[idx])}`).join(' ')
  return (
    <svg width={w} height={h} className="chart">
      <path d={d} fill="none" stroke="cyan" strokeWidth="2" />
    </svg>
  )
}

export default function Sector() {
  const { sector } = useParams()
  const [stocks, setStocks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [name, setName] = useState('')
  const [ticker, setTicker] = useState('')
  const [price, setPrice] = useState('')
  const [pe, setPe] = useState('')
  const [disc, setDisc] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [selected, setSelected] = useState(null)
  const [show, setShow] = useState(false)
  const [series, setSeries] = useState([])

  const title = useMemo(() => sector?.toUpperCase(), [sector])
  const bootstrapped = useRef(false)

  const loadStocks = async () => {
    setLoading(true)
    setError('')
    try {
      try {
        await API.portfolios.create({ pkey: sector, name: `${title} Sector`, sector, description: '' })
      } catch {}
      const list = await API.stocks.list(sector)
      setStocks(list)
      if (list.length) {
        setSelectedId(list[0].id)
        setSelected(list[0])
      }
      if (!bootstrapped.current && list.length < 10) {
        bootstrapped.current = true
        const defaults = {
          automobile: [
            { ticker: 'TATAMOTORS.NS', name: 'Tata Motors' },
            { ticker: 'MARUTI.NS', name: 'Maruti Suzuki' },
            { ticker: 'M&M.NS', name: 'Mahindra & Mahindra' },
            { ticker: 'HEROMOTOCO.NS', name: 'Hero MotoCorp' },
            { ticker: 'BAJAJ-AUTO.NS', name: 'Bajaj Auto' },
            { ticker: 'EICHERMOT.NS', name: 'Eicher Motors' },
            { ticker: 'ASHOKLEY.NS', name: 'Ashok Leyland' },
            { ticker: 'TVSMOTOR.NS', name: 'TVS Motor' },
            { ticker: 'BOSCHLTD.NS', name: 'Bosch' },
            { ticker: 'APOLLOTYRE.NS', name: 'Apollo Tyres' },
          ],
          banking: [
            { ticker: 'HDFCBANK.NS', name: 'HDFC Bank' },
            { ticker: 'SBIN.NS', name: 'State Bank of India' },
            { ticker: 'ICICIBANK.NS', name: 'ICICI Bank' },
            { ticker: 'KOTAKBANK.NS', name: 'Kotak Mahindra Bank' },
            { ticker: 'AXISBANK.NS', name: 'Axis Bank' },
            { ticker: 'INDUSINDBK.NS', name: 'IndusInd Bank' },
            { ticker: 'BANKBARODA.NS', name: 'Bank of Baroda' },
            { ticker: 'PNB.NS', name: 'Punjab National Bank' },
            { ticker: 'IDFCFIRSTB.NS', name: 'IDFC First Bank' },
            { ticker: 'FEDERALBNK.NS', name: 'Federal Bank' },
          ],
          finance: [
            { ticker: 'BAJFINANCE.NS', name: 'Bajaj Finance' },
            { ticker: 'BAJAJFINSV.NS', name: 'Bajaj Finserv' },
            { ticker: 'HDFCLIFE.NS', name: 'HDFC Life' },
            { ticker: 'HDFCAMC.NS', name: 'HDFC AMC' },
            { ticker: 'SBICARD.NS', name: 'SBI Cards' },
            { ticker: 'CHOLAFIN.NS', name: 'Chola Finance' },
            { ticker: 'MUTHOOTFIN.NS', name: 'Muthoot Finance' },
            { ticker: 'MANAPPURAM.NS', name: 'Manappuram Finance' },
            { ticker: 'LICHSGFIN.NS', name: 'LIC Housing Finance' },
            { ticker: 'PFC.NS', name: 'Power Finance' },
          ],
          hospitality: [
            { ticker: 'INDHOTEL.NS', name: 'Indian Hotels' },
            { ticker: 'EIHOTEL.NS', name: 'EIH' },
            { ticker: 'LEMONTREE.NS', name: 'Lemon Tree Hotels' },
            { ticker: 'TAJGVK.NS', name: 'Taj GVK Hotels' },
            { ticker: 'BYKE.NS', name: 'The Byke Hospitality' },
            { ticker: 'MAHLOG.NS', name: 'Mahindra Logistics' },
            { ticker: 'THOMASCOOK.NS', name: 'Thomas Cook' },
            { ticker: 'SPECIALITY.NS', name: 'Speciality Restaurants' },
            { ticker: 'ADVANIHOTR.NS', name: 'Advani Hotels' },
            { ticker: 'JINDHOT.NS', name: 'Jindal Hotels' },
          ],
          it: [
            { ticker: 'TCS.NS', name: 'TCS' },
            { ticker: 'INFY.NS', name: 'Infosys' },
            { ticker: 'WIPRO.NS', name: 'Wipro' },
            { ticker: 'HCLTECH.NS', name: 'HCL Technologies' },
            { ticker: 'TECHM.NS', name: 'Tech Mahindra' },
            { ticker: 'LTIM.NS', name: 'LTIMindtree' },
            { ticker: 'PERSISTENT.NS', name: 'Persistent Systems' },
            { ticker: 'COFORGE.NS', name: 'Coforge' },
            { ticker: 'MPHASIS.NS', name: 'Mphasis' },
            { ticker: 'TATAELXSI.NS', name: 'Tata Elxsi' },
          ],
          companies: [
            { ticker: 'RELIANCE.NS', name: 'Reliance Industries' },
            { ticker: 'ITC.NS', name: 'ITC' },
            { ticker: 'HINDUNILVR.NS', name: 'Hindustan Unilever' },
            { ticker: 'ASIANPAINT.NS', name: 'Asian Paints' },
            { ticker: 'NESTLEIND.NS', name: 'Nestlé India' },
            { ticker: 'BHARTIARTL.NS', name: 'Bharti Airtel' },
            { ticker: 'ULTRACEMCO.NS', name: 'UltraTech Cement' },
            { ticker: 'TATACONSUM.NS', name: 'Tata Consumer' },
            { ticker: 'LT.NS', name: 'Larsen & Toubro' },
            { ticker: 'DMART.NS', name: 'Avenue Supermarts' },
          ],
        }[sector] || []
        if (defaults.length) {
          const tasks = defaults.slice(0, 10).map(it => API.stocks.create({ portfolio: sector, name: it.name, ticker: it.ticker }))
          await Promise.allSettled(tasks)
          const refreshed = await API.stocks.list(sector)
          setStocks(refreshed)
          if (refreshed.length) {
            setSelectedId(refreshed[0].id)
            setSelected(refreshed[0])
          }
        }
      }
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadStocks() }, [sector])

  useEffect(() => {
    if (!selectedId) { setSeries([]); return }
    API.stocks.opportunity(selectedId).then(res => setSeries(res.series)).catch(()=>setSeries([]))
  }, [selectedId])

  const add = async (e) => {
    e.preventDefault()
    try {
      await API.stocks.create({
        portfolio: sector,
        name,
        ticker,
        price: price ? Number(price) : null,
        pe_ratio: pe ? Number(pe) : null,
        discount_ratio: disc ? Number(disc) : null
      })
      setName(''); setTicker(''); setPrice(''); setPe(''); setDisc('')
      await loadStocks()
    } catch (e) {
      setError(e.message)
    }
  }
  const importYF = async () => {
    try {
      const res = await API.stocks.yfList(sector)
      const items = res.items || []
      const tasks = items.map(it => API.stocks.create({ portfolio: sector, name: it.name, ticker: it.ticker }))
      await Promise.allSettled(tasks)
      await loadStocks()
    } catch (e) {
      setError(e.message)
    }
  }
  const refreshPrices = async () => {
    try {
      await API.stocks.refreshPrices(sector)
      await loadStocks()
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <section className="animate-in">
      <h2>{title} Stocks</h2>
      {error && <div className="error">{error}</div>}
      {loading ? <div>Loading...</div> : (
        <>
          <div className="card glass hover-float" style={{marginBottom:'16px'}}>
            <h3>Add Stock</h3>
            <form className="form row" onSubmit={add}>
              <input placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
              <input placeholder="Ticker" value={ticker} onChange={(e)=>setTicker(e.target.value)} />
              <input placeholder="Price" value={price} onChange={(e)=>setPrice(e.target.value)} />
              <input placeholder="PE ratio" value={pe} onChange={(e)=>setPe(e.target.value)} />
              <input placeholder="Discount ratio" value={disc} onChange={(e)=>setDisc(e.target.value)} />
              <button className="btn">Add</button>
            </form>
            <div style={{marginTop:'8px'}}>
              <button className="btn alt" onClick={importYF}>Import from Yahoo Finance</button>
              <button className="btn" style={{marginLeft:'8px'}} onClick={refreshPrices}>Refresh Prices</button>
            </div>
          </div>

          <div className="table-wrap">
            <table className="table card glass">
              <thead><tr>
                <th>Name</th><th>Ticker</th><th>PE</th><th>Discount</th><th>Price</th>
              </tr></thead>
              <tbody>
                {stocks.map(s => (
                  <tr key={s.id} onClick={()=>{
                    setSelectedId(s.id)
                    setSelected(s)
                    setShow(true)
                  }} className={selectedId===s.id?'active':''}>
                    <td>{s.name}</td>
                    <td>{s.ticker}</td>
                    <td>{s.pe_ratio ?? '-'}</td>
                    <td>{s.discount_ratio ?? '-'}</td>
                    <td>{s.price ?? '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {show && selected && (
            <div className="modal" onClick={()=>setShow(false)}>
              <div className="modal-card glass" onClick={(e)=>e.stopPropagation()}>
                <button className="modal-close" onClick={()=>setShow(false)}>×</button>
                <h3 style={{marginTop:0}}>{selected.name} <span className="muted">({selected.ticker})</span></h3>
                <div className="card glass" style={{marginTop:'8px'}}>
                  <h4>PE Ratio</h4>
                  <div className="metrics">{selected.pe_ratio ?? '-'}</div>
                </div>
                <div className="card glass" style={{marginTop:'8px'}}>
                  <h4>Discount Ratio</h4>
                  <div className="metrics">{selected.discount_ratio ?? '-'}</div>
                </div>
                <div className="card glass" style={{marginTop:'8px'}}>
                  <h4>Opportunity Graph</h4>
                  <LineChart data={series} />
                </div>
                <div className="card glass" style={{marginTop:'8px'}}>
                  <h4>Recent Activity</h4>
                  <div className="muted">No recent trades for this stock.</div>
                </div>
                <div className="card glass" style={{marginTop:'8px'}}>
                  <h4>Notes</h4>
                  <div className="muted">Add your notes or thesis here.</div>
                </div>
              </div>
            </div>
          )}

          <div className="card glass hover-float" style={{marginTop:'16px'}}>
            <h3>Sector Summary</h3>
            <div className="muted">Holdings: {stocks.length}</div>
            <div className="muted">Avg PE: {(() => {
              const vals = stocks.map(s=>Number(s.pe_ratio)).filter(n=>!Number.isNaN(n))
              return vals.length ? (vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(2) : '-'
            })()}</div>
            <div className="muted">Avg Discount: {(() => {
              const vals = stocks.map(s=>Number(s.discount_ratio)).filter(n=>!Number.isNaN(n))
              return vals.length ? (vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(2) : '-'
            })()}</div>
          </div>

          <div className="card glass hover-float" style={{marginTop:'16px'}}>
            <h3>Data Source</h3>
            <div className="muted">Tickers and names imported from Yahoo Finance when available.</div>
          </div>
        </>
      )}
    </section>
  )
}
