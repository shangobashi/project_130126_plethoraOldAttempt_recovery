import { TrendingUp, Volume2, Users, Clock } from "lucide-react"

const trendingPairs = [
  { pair: "SOL/USDC", volume: "$45.2M", change: "+12.4%", traders: "2.1K" },
  { pair: "RAY/SOL", volume: "$18.7M", change: "+8.9%", traders: "890" },
  { pair: "ORCA/USDC", volume: "$12.3M", change: "+15.2%", traders: "654" },
  { pair: "MNGO/SOL", volume: "$8.9M", change: "-3.1%", traders: "432" },
]

const recentTrades = [
  { pair: "SOL/USDC", amount: "250 SOL", value: "$48,750", time: "2s ago", type: "buy" },
  { pair: "RAY/SOL", amount: "1.2K RAY", value: "$1,200", time: "5s ago", type: "sell" },
  { pair: "ORCA/USDC", amount: "800 ORCA", value: "$1,200", time: "12s ago", type: "buy" },
  { pair: "SOL/USDC", amount: "95 SOL", value: "$18,525", time: "18s ago", type: "buy" },
]

export function MarketTrends() {
  return (
    <div className="space-y-6">
      {/* Trending Pairs */}
      <div className="glass-card elegant-fade-in">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-semibold text-foreground">Trending Pairs</h2>
        </div>

        <div className="space-y-3">
          {trendingPairs.map((pair) => (
            <div key={pair.pair} className="glass-panel rounded-lg p-4 hover:shadow-elegant transition-all duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-foreground">{pair.pair}</div>
                  <div className="flex items-center gap-3 text-sm text-foreground-secondary mt-1">
                    <div className="flex items-center gap-1">
                      <Volume2 className="w-3 h-3" />
                      {pair.volume}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {pair.traders}
                    </div>
                  </div>
                </div>
                <div className={`font-semibold ${
                  pair.change.startsWith('+') ? 'text-success' : 'text-destructive'
                }`}>
                  {pair.change}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Large Trades */}
      <div className="glass-card elegant-slide-up">
        <div className="flex items-center gap-2 mb-6">
          <Clock className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-semibold text-foreground">Recent Trades</h2>
        </div>

        <div className="space-y-3">
          {recentTrades.map((trade, index) => (
            <div key={index} className="glass-panel rounded-lg p-4 hover:shadow-elegant transition-all duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">{trade.pair}</span>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      trade.type === 'buy' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-destructive/10 text-destructive'
                    }`}>
                      {trade.type.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-sm text-foreground-secondary mt-1">
                    {trade.amount} • {trade.value}
                  </div>
                </div>
                <div className="text-sm text-foreground-secondary">
                  {trade.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}