const BASE_URL = 'https://www.alphavantage.co/query'

export async function fetchQuote(symbol, apiKey) {
  const res = await fetch(`${BASE_URL}?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`)
  const data = await res.json()
  const q = data['Global Quote']
  if (!q || !q['05. price']) throw new Error('Invalid response')
  return {
    symbol: q['01. symbol'],
    price: parseFloat(q['05. price']),
    change: parseFloat(q['09. change']),
    changePercent: parseFloat(q['10. change percent']),
    open: parseFloat(q['02. open']),
    high: parseFloat(q['03. high']),
    low: parseFloat(q['04. low']),
    volume: parseInt(q['06. volume']),
    prevClose: parseFloat(q['08. previous close']),
  }
}

export async function fetchIntraday(symbol, apiKey) {
  const res = await fetch(`${BASE_URL}?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=5min&apikey=${apiKey}&outputsize=compact`)
  const data = await res.json()
  const series = data['Time Series (5min)']
  if (!series) throw new Error('No intraday data')
  return Object.entries(series).slice(0, 78).reverse().map(([time, vals]) => ({
    time: time.split(' ')[1].slice(0, 5),
    price: parseFloat(vals['4. close']),
    volume: parseInt(vals['5. volume']),
  }))
}

export async function searchSymbol(keywords, apiKey) {
  const res = await fetch(`${BASE_URL}?function=SYMBOL_SEARCH&keywords=${keywords}&apikey=${apiKey}`)
  const data = await res.json()
  return (data.bestMatches || []).slice(0, 5).map(m => ({
    symbol: m['1. symbol'],
    name: m['2. name'],
    type: m['3. type'],
    region: m['4. region'],
  }))
}
