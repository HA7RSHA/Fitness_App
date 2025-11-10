import { Card, CardContent } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface StatsCardProps {
  label: string
  value: number
  unit: string
  icon: LucideIcon
  accent: string
}

export default function StatsCard({ label, value, unit, icon: Icon, accent }: StatsCardProps) {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur neon-glow-accent">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">{label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{value}</span>
              <span className="text-sm text-muted-foreground">{unit}</span>
            </div>
          </div>
          <div className={`p-3 bg-muted/30 rounded-lg ${accent}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
