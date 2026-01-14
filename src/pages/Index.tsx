import { Header } from "@/components/header"
import { SwapInterface } from "@/components/swap-interface"
import { PortfolioOverview } from "@/components/portfolio-overview"
import { MarketTrends } from "@/components/market-trends"

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Swap Interface */}
          <div className="lg:col-span-1">
            <SwapInterface />
          </div>

          {/* Portfolio and Market Data */}
          <div className="lg:col-span-2 space-y-8">
            <PortfolioOverview />
            <MarketTrends />
          </div>
        </div>

        {/* Professional Footer */}
        <footer className="mt-16 pt-8 border-t border-glass-border">
          <div className="text-center text-sm text-foreground-secondary">
            <p className="mb-2">
              Built with precision for professional traders • Powered by Solana
            </p>
            <p className="text-xs">
              © 2024 Mushi Corp. All rights reserved. • 
              <span className="text-accent ml-1">Professional. Elegant. Fast.</span>
            </p>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default Index