import { NextResponse } from "next/server";

const SYMBOLS = ["BTCUSDT", "ETHUSDT", "SOLUSDT", "BNBUSDT", "XRPUSDT"];

export const revalidate = 0;

export async function GET() {
  try {
    const results = await Promise.all(
      SYMBOLS.map(async (symbol) => {
        const response = await fetch(
          `https://data-api.binance.vision/api/v3/ticker/24hr?symbol=${symbol}`,
          { cache: "no-store", signal: AbortSignal.timeout(8000) }
        );
        if (!response.ok) throw new Error(`Market data unavailable for ${symbol}`);
        const item = await response.json();
        return {
          symbol: item.symbol,
          price: Number(item.lastPrice),
          changePercent: Number(item.priceChangePercent),
          high24h: Number(item.highPrice),
          low24h: Number(item.lowPrice),
          quoteVolume: Number(item.quoteVolume),
          updatedAt: item.closeTime,
        };
      })
    );

    return NextResponse.json(
      { source: "Binance public market data", updatedAt: Date.now(), markets: results },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch {
    return NextResponse.json(
      { error: "লাইভ মার্কেট ডেটা এখন পাওয়া যাচ্ছে না। কিছুক্ষণ পর আবার চেষ্টা করুন।" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
