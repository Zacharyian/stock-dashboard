import { useState } from 'react'
import { TrendingUp, TrendingDown, RefreshCw, X, Settings, Search } from 'lucide-react'
import { useStockData, useChartData } from '../hooks/useStockData'
import { searchSymbol } from '../utils/api'
import StockChart from './StockChart'
import ApiKeyModal from './ApiKeyModal'
import styles from './Dashboard.module.css'

const DEFAULT_WATCHLIST = ['AAPL', 'MSFT', 'GOOGL', 'NVDA', 'TSLA']

export default function Dashboard() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('av_api_key') || '')
  const [showApiModal, setShowApiModal] = useState(!localStorage.getItem('av_api_key'))
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('watchlist')
    return saved ? JSON.parse(saved) : DEFAULT_WATCHLIST
  })
  const [selected, setSelected] = useState('AAPL')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])

  const { quotes, loading, refresh } = useStockData(watchlist, apiKey)
  const { data: chartData, loading: chartLoading } = useChartData(selected, apiKey)

  const handleSearch = async (q) => {
    setSearchQuery(q)
    if (q.length < 2) return setSearchResults([])
    try {
      const results = await searchSymbol(q, apiKey)
      setSearchResults(results)
    } catch { setSearchResults([]) }
  }

  const addSymbol = (symbol) => {
    if (!watchlist.includes(symbol)) setWatchlist(prev => [...prev, symbol])
    setSearchQuery(''); setSearchResults([]); setSelected(symbol)
  }

  const removeSymbol = (symbol, e) => {
    e.stopPropagation()
    setWatchlist(prev => prev.filter(s => s !== symbol))
    if (selected === symbol) setSelected(watchlist[0])
  }

  const saveApiKey = (key) => {
    localStorage.setItem('av_api_key', key)
    setApiKey(key); setShowApiModal(false)
  }

  const selectedQuote = quotes[selected]

  return (
    <div className={styles.shell}>
      {showApiModal && <ApiKeyModal onSave={saveApiKey} />}
      <header className={styles.header}>
        <div className={styles.logo}><TrendingUp size={18} /><span>STOCKPULSE</span></div>
        <div className={styles.searchWrap}>
          <Search size={14} className={styles.searchIcon} />
          <input className={styles.searchInput} placeholder="Search symbol..." value={searchQuery} onChange={e => handleSearch(e.target.value)} />
          {searchResults.length > 0 && (
            <div className={styles.searchDropdown}>
              {searchResults.map(r => (
                <div key={r.symbol} className={styles.searchResult} onClick={() => addSymbol(r.symbol)}>
                  <span className={styles.resultSymbol}>{r.symbol}</span>
                  <span className={styles.resultName}>{r.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className={styles.headerActions}>
          <button className={styles.iconBtn} onClick={refresh} disabled={loading}><RefreshCw size={15} className={loading ? styles.spin : ''} /></button>
          <button className={styles.iconBtn} onClick={() => setShowApiModal(true)}><Settings size={15} /></button>
        </div>
      </header>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarLabel}>WATCHLIST</div>
          {watchlist.map(sym => {
            const q = quotes[sym]
            const up = q && q.change >= 0
            return (
              <div key={sym} className={`${styles.ticker} ${selected === sym ? styles.tickerActive : ''}`} onClick={() => setSelected(sym)}>
                <div className={styles.tickerLeft}>
                  <span className={styles.tickerSym}>{sym}</span>
                  {q && !q.error && <span className={`${styles.tickerPct} ${up ? styles.up : styles.down}`}>{up ? '+' : ''}{q.changePercent?.toFixed(2)}%</span>}
                </div>
                <div className={styles.tickerRight}>
                  {q && !q.error ? <span className={styles.tickerPrice}>${q.price?.toFixed(2)}</span> : <span className={styles.muted}>{loading ? '…' : '—'}</span>}
                  <button className={styles.removeBtn} onClick={e => removeSymbol(sym, e)}><X size={11} /></button>
                </div>
              </div>
            )
          })}
        </aside>

        <main className={styles.main}>
          {selectedQuote && !selectedQuote.error ? (
            <>
              <div className={styles.quoteHeader}>
                <div>
                  <h1 className={styles.symbol}>{selected}</h1>
                  <div className={styles.price}>${selectedQuote.price?.toFixed(2)}</div>
                </div>
                <div className={`${styles.changeBadge} ${selectedQuote.change >= 0 ? styles.up : styles.down}`}>
                  {selectedQuote.change >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  <span>{selectedQuote.change >= 0 ? '+' : ''}{selectedQuote.change?.toFixed(2)}</span>
                  <span>({selectedQuote.changePercent?.toFixed(2)}%)</span>
                </div>
              </div>
              <div className={styles.statsGrid}>
                {[
                  { label: 'OPEN', value: `$${selectedQuote.open?.toFixed(2)}` },
                  { label: 'HIGH', value: `$${selectedQuote.high?.toFixed(2)}` },
                  { label: 'LOW', value: `$${selectedQuote.low?.toFixed(2)}` },
                  { label: 'PREV CLOSE', value: `$${selectedQuote.prevClose?.toFixed(2)}` },
                  { label: 'VOLUME', value: selectedQuote.volume?.toLocaleString() },
                ].map(s => (
                  <div key={s.label} className={styles.statCard}>
                    <div className={styles.statLabel}>{s.label}</div>
                    <div className={styles.statValue}>{s.value}</div>
                  </div>
                ))}
              </div>
              <div className={styles.chartWrap}>
                <div className={styles.chartTitle}>INTRADAY — 5 MIN</div>
                {chartLoading ? <div className={styles.chartLoading}>Loading chart…</div>
                  : chartData.length > 0 ? <StockChart data={chartData} up={selectedQuote.change >= 0} />
                  : <div className={styles.chartLoading}>Chart data unavailable (market may be closed)</div>}
              </div>
            </>
          ) : (
            <div className={styles.emptyState}>{loading ? 'Fetching data…' : selectedQuote?.error ? `Error: ${selectedQuote.error}` : 'Select a stock'}</div>
          )}
        </main>
      </div>
    </div>
  )
}
