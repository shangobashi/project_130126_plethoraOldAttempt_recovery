import { useState } from "react"
import { ArrowDownUp, Settings, TrendingUp, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function SwapInterface() {
  const [fromAmount, setFromAmount] = useState("")
  const [toAmount, setToAmount] = useState("")
  const [fromToken, setFromToken] = useState("SOL")
  const [toToken, setToToken] = useState("USDC")

  return (
    <div className="glass-card elegant-fade-in max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Swap Tokens</h2>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-xs text-accent font-medium">
            <Zap className="w-3 h-3" />
            Lightning Route
          </div>
          <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {/* From Token */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground-secondary">From</Label>
          <div className="relative">
            <div className="glass-panel rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <Button variant="ghost" className="h-auto p-2 gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-accent"></div>
                  <span className="font-semibold">{fromToken}</span>
                </Button>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  className="text-right text-xl font-semibold bg-transparent border-none p-0 h-auto focus-visible:ring-0"
                />
              </div>
              <div className="flex items-center justify-between text-sm text-foreground-secondary">
                <span>Balance: 12.5 SOL</span>
                <span>≈ $2,450.00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Swap Direction Button */}
        <div className="flex justify-center">
          <Button
            variant="ghost"
            size="sm"
            className="glass-button w-10 h-10 rounded-full hover:rotate-180 transition-transform duration-300"
          >
            <ArrowDownUp className="w-4 h-4" />
          </Button>
        </div>

        {/* To Token */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground-secondary">To</Label>
          <div className="relative">
            <div className="glass-panel rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <Button variant="ghost" className="h-auto p-2 gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-primary"></div>
                  <span className="font-semibold">{toToken}</span>
                </Button>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={toAmount}
                  onChange={(e) => setToAmount(e.target.value)}
                  className="text-right text-xl font-semibold bg-transparent border-none p-0 h-auto focus-visible:ring-0"
                  readOnly
                />
              </div>
              <div className="flex items-center justify-between text-sm text-foreground-secondary">
                <span>Balance: 1,250.00 USDC</span>
                <span>≈ $1,250.00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Route Information */}
        <div className="glass-panel rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-foreground-secondary">Best Route</span>
            <div className="flex items-center gap-1 text-accent">
              <TrendingUp className="w-3 h-3" />
              <span className="font-medium">Raydium → Orca</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-foreground-secondary">Price Impact</span>
              <span className="text-success font-medium">0.12%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-foreground-secondary">Fee</span>
              <span className="text-foreground font-medium">0.1%</span>
            </div>
          </div>
        </div>

        {/* Swap Button */}
        <Button className="w-full h-12 text-base font-semibold bg-gradient-accent hover:shadow-accent transition-all duration-200">
          Connect Wallet
        </Button>
      </div>
    </div>
  )
}