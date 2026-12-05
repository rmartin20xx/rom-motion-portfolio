const tickers = ['JFC', 'BDO', 'SM'];

function reply(data, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

export default async function handler(request) {
  if (request.method !== 'POST') return reply({ error: 'Use POST to sync prices.' }, 405);
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return reply({ error: 'Open PSE Signal Lab to sync prices.' }, 403);
  }
  let apiKey;
  try {
    ({ apiKey } = await request.json());
  } catch {
    return reply({ error: 'Enter your EODHD API key.' }, 400);
  }
  if (typeof apiKey !== 'string' || !/^[A-Za-z0-9._-]{8,128}$/.test(apiKey)) {
    return reply({ error: 'Enter a valid EODHD API key.' }, 400);
  }

  const from = new Date();
  from.setUTCDate(from.getUTCDate() - 350);
  const results = await Promise.all(tickers.map(async ticker => {
    const url = new URL('https://eodhd.com/api/eod/' + ticker + '.PSE');
    url.search = new URLSearchParams({
      api_token: apiKey, fmt: 'json', period: 'd', from: from.toISOString().slice(0, 10)
    });
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(8000), redirect: 'error' });
      if (!response.ok) {
        const error = response.status === 429 ? 'Daily API quota or request limit reached.'
          : [401, 402, 403].includes(response.status) ? 'EODHD rejected this key or tier for the ticker.'
          : 'EODHD did not return price history.';
        return { ticker, error };
      }
      const bars = await response.json();
      if (!Array.isArray(bars) || bars.length < 100) {
        return { ticker, error: 'EODHD returned fewer than 100 daily rows.' };
      }
      return {
        ticker,
        bars: bars.map(({ date, open, high, low, close, volume }) => ({ date, open, high, low, close, volume }))
      };
    } catch {
      return { ticker, error: 'EODHD did not respond. Try again later.' };
    }
  }));
  return reply({ results });
}
