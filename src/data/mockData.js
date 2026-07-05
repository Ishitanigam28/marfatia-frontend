export const STOCKS = [
  { id: 1, symbol: 'RELIANCE', name: 'Reliance Industries', price: 2847.30, change: 34.5, changeP: 1.23, sector: 'Energy', volume: '2.4M', mktCap: '19.2L Cr', sparkline: [2780,2790,2810,2795,2820,2835,2847] },
  { id: 2, symbol: 'TCS', name: 'Tata Consultancy', price: 3921.15, change: -28.9, changeP: -0.73, sector: 'IT', volume: '1.1M', mktCap: '14.2L Cr', sparkline: [3960,3945,3930,3950,3925,3910,3921] },
  { id: 3, symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1678.40, change: 22.1, changeP: 1.34, sector: 'Banking', volume: '3.2M', mktCap: '12.8L Cr', sparkline: [1640,1650,1660,1655,1670,1672,1678] },
  { id: 4, symbol: 'INFY', name: 'Infosys', price: 1847.65, change: -15.3, changeP: -0.82, sector: 'IT', volume: '980K', mktCap: '7.7L Cr', sparkline: [1870,1860,1855,1865,1850,1842,1847] },
  { id: 5, symbol: 'WIPRO', name: 'Wipro Ltd', price: 487.20, change: 8.6, changeP: 1.80, sector: 'IT', volume: '1.5M', mktCap: '2.5L Cr', sparkline: [475,478,482,480,485,486,487] },
  { id: 6, symbol: 'SBIN', name: 'State Bank of India', price: 812.35, change: 11.4, changeP: 1.42, sector: 'Banking', volume: '4.1M', mktCap: '7.2L Cr', sparkline: [800,804,808,806,810,811,812] },
  { id: 7, symbol: 'BAJFINANCE', name: 'Bajaj Finance', price: 7124.50, change: -94.2, changeP: -1.31, sector: 'Finance', volume: '650K', mktCap: '4.3L Cr', sparkline: [7250,7220,7180,7200,7150,7130,7124] },
  { id: 8, symbol: 'TATAMOTORS', name: 'Tata Motors', price: 924.10, change: 18.7, changeP: 2.06, sector: 'Auto', volume: '2.8M', mktCap: '3.4L Cr', sparkline: [898,905,910,908,918,922,924] },
];

export const INDICES = [
  { name: 'SENSEX', value: '82,497.35', change: '+340.12', changeP: '+0.41%', up: true },
  { name: 'NIFTY 50', value: '25,124.00', change: '+98.45', changeP: '+0.39%', up: true },
  { name: 'NIFTY BANK', value: '53,672.80', change: '-124.30', changeP: '-0.23%', up: false },
  { name: 'NIFTY IT', value: '38,945.60', change: '+210.55', changeP: '+0.54%', up: true },
  { name: 'INDIA VIX', value: '13.42', change: '-0.28', changeP: '-2.04%', up: false },
];

export const CHART_DATA = [
  { time: '9:15', price: 25020, volume: 420000 },
  { time: '9:30', price: 25048, volume: 380000 },
  { time: '9:45', price: 25012, volume: 510000 },
  { time: '10:00', price: 25080, volume: 460000 },
  { time: '10:15', price: 25095, volume: 390000 },
  { time: '10:30', price: 25060, volume: 420000 },
  { time: '10:45', price: 25115, volume: 480000 },
  { time: '11:00', price: 25087, volume: 350000 },
  { time: '11:15', price: 25132, volume: 510000 },
  { time: '11:30', price: 25098, volume: 440000 },
  { time: '11:45', price: 25124, volume: 490000 },
  { time: '12:00', price: 25110, volume: 380000 },
  { time: '12:15', price: 25140, volume: 410000 },
  { time: '12:30', price: 25124, volume: 395000 },
];

export const PORTFOLIO = [
  { symbol: 'RELIANCE', qty: 10, avgCost: 2680, ltp: 2847.30, invested: 26800, current: 28473, pnl: 1673, pnlP: 6.24 },
  { symbol: 'TCS', qty: 5, avgCost: 4010, ltp: 3921.15, invested: 20050, current: 19606, pnl: -445, pnlP: -2.22 },
  { symbol: 'INFY', qty: 15, avgCost: 1700, ltp: 1847.65, invested: 25500, current: 27715, pnl: 2215, pnlP: 8.69 },
  { symbol: 'SBIN', qty: 30, avgCost: 770, ltp: 812.35, invested: 23100, current: 24371, pnl: 1271, pnlP: 5.50 },
  { symbol: 'TATAMOTORS', qty: 20, avgCost: 880, ltp: 924.10, invested: 17600, current: 18482, pnl: 882, pnlP: 5.01 },
];

export const NEWS = [
  { id: 1, headline: 'RBI keeps repo rate unchanged at 6.5% for 7th consecutive meeting', tag: 'Macro', time: '2 min ago', impact: 'neutral' },
  { id: 2, headline: 'Reliance Industries Q4 PAT surges 19% YoY; beats analyst estimates', tag: 'Results', time: '18 min ago', impact: 'positive' },
  { id: 3, headline: 'SEBI tightens F&O margin rules; derivatives volumes may fall 20%', tag: 'Regulation', time: '1 hr ago', impact: 'negative' },
  { id: 4, headline: 'India GDP growth projected at 7.2% for FY26: IMF', tag: 'Economy', time: '2 hr ago', impact: 'positive' },
  { id: 5, headline: 'TCS bags $1.5B deal from European banking consortium', tag: 'Corporate', time: '3 hr ago', impact: 'positive' },
];

export const HEATMAP_DATA = [
  { symbol: 'RELIANCE', change: 1.23, weight: 9.2 },
  { symbol: 'TCS', change: -0.73, weight: 8.1 },
  { symbol: 'HDFCBANK', change: 1.34, weight: 7.8 },
  { symbol: 'INFY', change: -0.82, weight: 5.2 },
  { symbol: 'ICICIBANK', change: 0.91, weight: 5.0 },
  { symbol: 'HINDUNILVR', change: -0.34, weight: 4.1 },
  { symbol: 'ITC', change: 1.10, weight: 3.9 },
  { symbol: 'KOTAKBANK', change: 0.52, weight: 3.5 },
  { symbol: 'SBIN', change: 1.42, weight: 3.2 },
  { symbol: 'BAJFINANCE', change: -1.31, weight: 2.9 },
  { symbol: 'WIPRO', change: 1.80, weight: 2.4 },
  { symbol: 'TATAMOTORS', change: 2.06, weight: 2.1 },
  { symbol: 'AXISBANK', change: 0.67, weight: 2.0 },
  { symbol: 'LTIM', change: -0.44, weight: 1.8 },
  { symbol: 'M&M', change: 1.55, weight: 1.7 },
  { symbol: 'SUNPHARMA', change: -0.28, weight: 1.5 },
];

export const AI_SIGNALS = [
  { symbol: 'RELIANCE', signal: 'BUY', confidence: 82, reason: 'Strong breakout above 200 DMA with volume surge', riskLevel: 'Low' },
  { symbol: 'TATAMOTORS', signal: 'BUY', confidence: 74, reason: 'EV segment momentum + FII accumulation detected', riskLevel: 'Medium' },
  { symbol: 'BAJFINANCE', signal: 'SELL', confidence: 68, reason: 'Bearish divergence on RSI; NBFC headwinds', riskLevel: 'Medium' },
  { symbol: 'TCS', signal: 'HOLD', confidence: 71, reason: 'Neutral zone; await Q1 result catalyst', riskLevel: 'Low' },
];

export const SECTOR_DATA = [
  { sector:'IT',       change: 0.54, stocks:['TCS','INFY','WIPRO','LTIM','HCLTECH'], marketCap: 38.2 },
  { sector:'Banking',  change: 1.34, stocks:['HDFCBANK','ICICIBANK','SBIN','AXISBANK','KOTAKBANK'], marketCap: 52.1 },
  { sector:'Energy',   change: 1.23, stocks:['RELIANCE','ONGC','POWERGRID','NTPC','BPCL'], marketCap: 29.8 },
  { sector:'Auto',     change: 2.06, stocks:['TATAMOTORS','M&M','MARUTI','BAJAJ-AUTO','EICHERMOT'], marketCap: 18.4 },
  { sector:'Finance',  change:-1.31, stocks:['BAJFINANCE','BAJAJFINSV','CHOLAFIN','SHRIRAMFIN'], marketCap: 14.6 },
  { sector:'FMCG',     change:-0.34, stocks:['HINDUNILVR','ITC','NESTLEIND','BRITANNIA'], marketCap: 22.3 },
  { sector:'Pharma',   change:-0.28, stocks:['SUNPHARMA','DRREDDY','CIPLA','DIVISLAB'], marketCap: 16.7 },
  { sector:'Metal',    change: 1.10, stocks:['TATASTEEL','JSWSTEEL','HINDALCO','COALINDIA'], marketCap: 12.5 },
];

export const TOP_GAINERS = [
  { symbol:'TATAMOTORS', name:'Tata Motors',      price:924.10,  change:18.7,  changeP:2.06, volume:'2.8M' },
  { symbol:'WIPRO',      name:'Wipro Ltd',         price:487.20,  change:8.6,   changeP:1.80, volume:'1.5M' },
  { symbol:'SBIN',       name:'State Bank',        price:812.35,  change:11.4,  changeP:1.42, volume:'4.1M' },
  { symbol:'HDFCBANK',   name:'HDFC Bank',         price:1678.40, change:22.1,  changeP:1.34, volume:'3.2M' },
  { symbol:'RELIANCE',   name:'Reliance Ind.',     price:2847.30, change:34.5,  changeP:1.23, volume:'2.4M' },
];

export const TOP_LOSERS = [
  { symbol:'BAJFINANCE',  name:'Bajaj Finance',    price:7124.50, change:-94.2, changeP:-1.31, volume:'650K' },
  { symbol:'TCS',         name:'TCS',              price:3921.15, change:-28.9, changeP:-0.73, volume:'1.1M' },
  { symbol:'INFY',        name:'Infosys',          price:1847.65, change:-15.3, changeP:-0.82, volume:'980K' },
  { symbol:'HINDUNILVR',  name:'HUL',              price:2210.30, change:-7.5,  changeP:-0.34, volume:'520K' },
  { symbol:'SUNPHARMA',   name:'Sun Pharma',       price:1654.80, change:-4.6,  changeP:-0.28, volume:'410K' },
];
