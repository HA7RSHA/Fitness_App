import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Workout {
  id: number
  name: string
  calories: number
  duration: number
  type: string
}

interface Meal {
  id: number
  meal: string
  calories: number
  protein: number
}

interface ProgressChartProps {
  workouts: Workout[]
  nutrition: Meal[]
}

export default function ProgressChart({ workouts, nutrition }: ProgressChartProps) {
  // Prepare data for charts
  const workoutData = workouts.map((w) => ({
    name: w.name.substring(0, 10),
    calories: w.calories,
    duration: w.duration,
  }))

  const nutritionData = nutrition.map((m) => ({
    name: m.meal.substring(0, 10),
    calories: m.calories,
    protein: m.protein,
  }))

  const burnVsConsume = [
    {
      name: "Daily",
      burned: workouts.reduce((sum, w) => sum + w.calories, 0),
      consumed: nutrition.reduce((sum, m) => sum + m.calories, 0),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-balance mb-2">Analytics</h2>
        <p className="text-muted-foreground">Visualize your fitness progress</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Calories by Workout</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={workoutData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="name" stroke="#999999" />
                <YAxis stroke="#999999" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2a2a2a" }} />
                <Bar dataKey="calories" fill="#00ff41" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Nutrition Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={nutritionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="name" stroke="#999999" />
                <YAxis stroke="#999999" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2a2a2a" }} />
                <Bar dataKey="calories" fill="#ff6b35" radius={[8, 8, 0, 0]} />
                <Bar dataKey="protein" fill="#00d9ff" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Burned vs Consumed</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={burnVsConsume}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="name" stroke="#999999" />
              <YAxis stroke="#999999" />
              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2a2a2a" }} />
              <Legend />
              <Bar dataKey="burned" fill="#00ff41" radius={[8, 8, 0, 0]} />
              <Bar dataKey="consumed" fill="#ff6b35" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
