import { BarChart3, GitFork, History, Settings, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/ui/theme-toggle"

export function Header() {
  return (
    <header className="glass-panel border-b border-glass-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-accent rounded-lg flex items-center justify-center">
              <GitFork className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Plethora</h1>
              <p className="text-xs text-foreground-secondary">by Mushi Corp</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Button variant="ghost" className="glass-button">
              Swap
            </Button>
            <Button variant="ghost" className="glass-button">
              Portfolio
            </Button>
            <Button variant="ghost" className="glass-button">
              Analytics
            </Button>
            <Button variant="ghost" className="glass-button">
              <BarChart3 className="w-4 h-4 mr-2" />
              Markets
            </Button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="glass-button">
              <History className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="glass-button">
              <Settings className="w-4 h-4" />
            </Button>
            <ThemeToggle />
            <Button className="glass-button bg-gradient-accent hover:shadow-accent">
              <User className="w-4 h-4 mr-2" />
              Connect Wallet
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}