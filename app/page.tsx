 "use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, RefreshCw, Search, ShieldCheck, TrendingUp, TrendingDown, Wifi, WifiOff } from "lucide-react";

type Market = {
  symbol: string; price: number; changePercent: number;
  high24h: number; low24h: number; quoteVolume: number; updatedAt: number;
};
type ApiResponse = { markets?: Market[]; error?: string; updatedAt?: number; source?: string };

const labels: Record<string, string> = {
  BTCUSDT: "Bitcoin", ETHUSDT: "Ethereum", SOLUSDT: "Solana",
  BNBUSDT: "BNB", XRPUSDT: "XRP"
};

function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD",
    maximumFractionDigits: value < 1 ? 5 : value < 100 ? 3 : 2
  }).format(value);
}
function compact(value: number) {
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(value);
}

export default function Home() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("BTCUSDT");

  const refresh = useCallback(async () => {
    try {
      const response = await fetch("/api/market", { cache: "no-store" });
      const data: ApiResponse = await response.json();
      if (!response.ok || !data.markets) throw new Error(data.error || "ডেটা পাওয়া যায়নি");
      setMarkets(data.markets);
      setUpdatedAt(data.updatedAt ?? Date.now());
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "সংযোগে সমস্যা হয়েছে");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const timer = window.setInterval(refresh, 10000);
    return () => window.clearInterval(timer);
  }, [refresh]);

  const visible = useMemo(
    () => markets.filter(m => (m.symbol + " " + (labels[m.symbol] || "")).toLowerCase().includes(query.toLowerCase())),
    [markets, query]
  );
  const active = markets.find(m => m.symbol === selected) || markets[0];

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brandIcon"><Activity size={22}/></span><span>SIZAR<span className="brandAccent"> BOT</span><small>LIVE MARKET WATCH</small></span></a>
        <div className="topRight">
          <span className={`statusTag ${error ? "offline" : "online"}`}>{error ? <WifiOff size={13}/> : <Wifi size={13}/>} {error ? "DISCONNECTED" : "LIVE DATA"}</span>
          <button className="refreshButton" onClick={refresh} aria-label="Refresh"><RefreshCw size={17}/></button>
        </div>
      </header>

      <section className="welcome">
        <div><p className="eyebrow">লাইভ মার্কেট পর্যবেক্ষণ</p><h1>মার্কেট দেখুন,<br/><span>তথ্য বুঝে শিখুন।</span></h1>
          <p className="sub">Sizar Bot-এ ক্রিপ্টো মার্কেটের সর্বশেষ মূল্য ও ২৪ ঘণ্টার পরিবর্তন দেখুন। তথ্য প্রায় প্রতি ১০ সেকেন্ডে আপডেট হয়।</p>
        </div>
        <div className="heroIcon"><Activity size={50}/><span>LIVE<br/>MARKET</span></div>
      </section>

      <section className="notice"><ShieldCheck size={20}/><p><b>শিক্ষামূলক ব্যবহার:</b> এখানে কেবল লাইভ বাজারের তথ্য ও পরিবর্তন দেখানো হয়। এটি Buy/Sell নির্দেশনা নয়, এবং লাভের নিশ্চয়তা দেয় না।</p></section>

      <section className="sectionHead"><div><p className="eyebrow">MARKET OVERVIEW</p><h2>লাইভ মার্কেট</h2></div><span className="updated">{updatedAt ? `সর্বশেষ: ${new Date(updatedAt).toLocaleTimeString("bn-BD")}` : "ডেটা লোড হচ্ছে…"}</span></section>

      {error && <div className="errorBox">{error} <button onClick={refresh}>আবার চেষ্টা করুন</button></div>}
      <div className="marketToolbar">
        <label className="search"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="কয়েন খুঁজুন"/></label>
        <span className="autoUpdate">{loading ? "ডেটা লোড হচ্ছে…" : "১০ সেকেন্ডে স্বয়ংক্রিয় আপডেট"}</span>
      </div>

      <section className="marketLayout">
        <div className="marketList">
          {loading && markets.length === 0 && <p className="empty">লাইভ ডেটা লোড হচ্ছে…</p>}
          {visible.map(m => <button key={m.symbol} onClick={() => setSelected(m.symbol)} className={`marketRow ${selected === m.symbol ? "selected" : ""}`}>
            <span className="coinIcon">{m.symbol[0]}</span>
            <span className="coinName"><b>{m.symbol.replace("USDT", "/USDT")}</b><small>{labels[m.symbol]}</small></span>
            <span className="coinPrice"><b>{money(m.price)}</b><small className={m.changePercent >= 0 ? "up" : "down"}>{m.changePercent >= 0 ? "+" : ""}{m.changePercent.toFixed(2)}%</small></span>
          </button>)}
          {!loading && visible.length === 0 && <p className="empty">কোনো মার্কেট পাওয়া যায়নি।</p>}
        </div>

        {active ? <article className="detailCard">
          <div className="detailTop"><span className="eyebrow">LIVE MARKET DETAILS</span><span className="liveDot">● LIVE</span></div>
          <h3>{active.symbol.replace("USDT", "/USDT")}</h3><p className="assetName">{labels[active.symbol]} · USDT</p>
          <div className="bigPrice">{money(active.price)}</div>
          <div className={`changePill ${active.changePercent >= 0 ? "positive" : "negative"}`}>
            {active.changePercent >= 0 ? <TrendingUp size={16}/> : <TrendingDown size={16}/>}
            {active.changePercent >= 0 ? "+" : ""}{active.changePercent.toFixed(2)}% <span>২৪ ঘণ্টা</span>
          </div>
          <div className="rangeGrid">
            <div><small>২৪ ঘণ্টার সর্বোচ্চ</small><b>{money(active.high24h)}</b></div>
            <div><small>২৪ ঘণ্টার সর্বনিম্ন</small><b>{money(active.low24h)}</b></div>
            <div><small>২৪ ঘণ্টার ভলিউম</small><b>${compact(active.quoteVolume)}</b></div>
          </div>
          <p className="detailFoot">তথ্যসূত্র: Binance public market data · মূল্য USDT-তে</p>
        </article> : <article className="detailCard empty">মার্কেটের তথ্য পাওয়া গেলে এখানে দেখাবে।</article>}
      </section>

      <section className="learnCard"><div className="learnIcon"><TrendingUp size={23}/></div><div><h3>পরিবর্তন কীভাবে বুঝবেন?</h3><p>সবুজ মানে গত ২৪ ঘণ্টায় দাম বেড়েছে, লাল মানে কমেছে। অতীতের পরিবর্তন ভবিষ্যৎ দামের নিশ্চয়তা দেয় না।</p></div></section>
      <footer><span>© 2026 Sizar Bot</span><span><ShieldCheck size={14}/> শিক্ষামূলক ড্যাশবোর্ড</span></footer>
    </main>
  );
}
