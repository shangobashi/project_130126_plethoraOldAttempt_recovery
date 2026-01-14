import { TrendingUp, TrendingDown, Wallet, DollarSign } from "lucide-react"

const portfolioData = [
  { token: "SOL", amount: "12.5", value: "$2,450.00", change: "+5.2%", isPositive: true },
  { token: "USDC", amount: "1,250.00", value: "$1,250.00", change: "0.0%", isPositive: true },
  { token: "RAY", amount: "450.0", value: "$450.00", change: "-2.1%", isPositive: false },
  { token: "ORCA", amount: "125.0", value: "$187.50", change: "+8.7%", isPositive: true },
]

export function PortfolioOverview() {
  const totalValue = "$4,337.50"
  const totalChange = "+3.8%"

  return (
    <div className="glass-card elegant-slide-up">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Wallet className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-semibold text-foreground">Portfolio</h2>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-foreground">{totalValue}</div>
          <div className="flex items-center gap-1 text-success text-sm font-medium">
            <TrendingUp className="w-3 h-3" />
            {totalChange}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {portfolioData.map((token) => (
          <div key={token.token} className="glass-panel rounded-lg p-4 hover:shadow-elegant transition-all duration-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-accent flex items-center justify-center">
                  <span className="text-xs font-bold text-accent-foreground">{token.token[0]}</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">{token.token}</div>
                  <div className="text-sm text-foreground-secondary">{token.amount}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-foreground">{token.value}</div>
                <div className={`text-sm font-medium flex items-center gap-1 justify-end ${
                  token.isPositive ? 'text-success' : 'text-destructive'
                }`}>
                  {token.isPositive ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {token.change}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-glass-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-foreground-secondary">Total P&L (24h)</span>
          <div className="flex items-center gap-1 text-success font-medium">
            <DollarSign className="w-3 h-3" />
            +$124.50
          </div>
        </div>
      </div>
    </div>
  )
}