import { useEffect, useState } from "react";
import { coinService } from "../../services/coinService";
import { Link } from "react-router-dom";

// Small coins need significant digits; larger ones read as ordinary prices.
function formatUsd(price: number) {
  return price.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    ...(price < 1 ? { maximumSignificantDigits: 4 } : { maximumFractionDigits: 2 }),
  });
}

export default function HeroSection() {
  const [trending, setTrending] = useState<any[]>([]);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const data = await coinService.getTrendingCoins();
        setTrending(data.coins);
      } catch (error) {
        console.error("Error fetching trending coins:", error);
      }
    };
    fetchTrending();
  }, []);

  return (
    <section className="border-b border-white/10 bg-[#0b0d11]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-[1.02] text-white">
            Prices for the coins <span className="premium-gradient-text">you watch</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-gray-400">
            Search the market, open a coin to see its chart, and keep the ones you follow in your watch list.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold text-gray-400">
            Trending on CoinGecko, prices in USD
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
            {trending.length === 0
              ? Array.from({ length: 8 }, (_, i) => (
                  <li key={i} className="h-[68px] animate-pulse bg-[#12151b]" />
                ))
              : trending.slice(0, 8).map(({ item: coin }) => {
                  const change = coin.data.price_change_percentage_24h?.usd;
                  return (
                    <li key={coin.id} className="bg-[#12151b]">
                      <Link
                        to={`/${coin.id}`}
                        className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-white/5"
                      >
                        <img src={coin.large} alt="" className="h-11 w-11 rounded-full object-cover" />
                        <span className="min-w-0">
                          <span className="block font-bold text-white uppercase truncate">{coin.symbol}</span>
                          <span className="block text-sm text-gray-500 truncate">{coin.name}</span>
                        </span>
                        <span className="ml-auto text-right tabular-nums">
                          <span className="block font-bold text-white">{formatUsd(coin.data.price)}</span>
                          <span className={`block text-sm font-bold ${change > 0 ? "text-emerald-400" : "text-rose-400"}`}>
                            {change > 0 ? "+" : ""}
                            {change?.toFixed(2)}%
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
          </ul>
        </div>
      </div>
    </section>
  );
}
