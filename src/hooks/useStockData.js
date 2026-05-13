import { useState, useEffect, useCallback } from 'react'
import { fetchQuote, fetchIntraday } from '../utils/api'

export function useStockData(symbols, apiKey) {
  const [quotes, setQuotes] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const refresh = useCallback(async () => {
    if (!apiKey || symbols.length === 0) return
    setLoading(true)
    setError(null)
    try {
      const results = {}
      for (const sym of symbols) {
        try {
          results[sym] = await fetchQuote(sym, apiKey)
          await new Promise(r => setTimeout(r, 300))
        } catch (e) {
          results[sym] = { error: e.message }
        }
      }
      setQuotes(results)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [symbols.join(','), apiKey])

  useEffect(() => { refresh() }, [refresh])

  return { quotes, loading, error, refresh }
}

export function useChartData(symbol, apiKey) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!symbol || !apiKey) return
    setLoading(true)
    fetchIntraday(symbol, apiKey)
      .then(setData)
      .catch(() => setData([]))
      .finally(() => setLoading(false))
  }, [symbol, apiKey])

  return { data, loading }
}
