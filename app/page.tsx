"use client"

import { useState } from "react"
import { Activity, Flame, Apple, TrendingUp, Plus, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import StatsCard from "@/components/stats-card"
import WorkoutTracker from "@/components/workout-tracker"
import NutritionLogger from "@/components/nutrition-logger"
import ProgressChart from "@/components/progress-chart"
import ProfilePage from "@/components/profile-page"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [workouts, setWorkouts] = useState([
    { id: 1, name: "Morning Run", calories: 450, duration: 35, type: "cardio" },
    { id: 2, name: "Weight Training", calories: 380, duration: 45, type: "strength" },
  ])
  const [nutrition, setNutrition] = useState([
    { id: 1, meal: "Breakfast", calories: 520, protein: 25 },
    { id: 2, meal: "Lunch", calories: 680, protein: 35 },
  ])

  const totalCaloriesBurned = workouts.reduce((sum, w) => sum + w.calories, 0)
  const totalCaloriesConsumed = nutrition.reduce((sum, n) => sum + n.calories, 0)
  const calorieBalance = totalCaloriesBurned - totalCaloriesConsumed

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center neon-glow">
              <Activity className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold primary-text">FitNerd</h1>
          </div>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r border-border bg-secondary/20 backdrop-blur p-6">
          <nav className="space-y-2">
            {[
              { id: "overview", label: "Overview", icon: TrendingUp },
              { id: "workouts", label: "Workouts", icon: Activity },
              { id: "nutrition", label: "Nutrition", icon: Apple },
              { id: "analytics", label: "Analytics", icon: Flame },
              { id: "profile", label: "Profile", icon: Activity }, // added profile tab
            ].map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === item.id
                      ? "bg-primary text-primary-foreground neon-glow"
                      : "text-foreground hover:bg-muted/50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-6xl mx-auto px-6 py-8">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-balance mb-2">Welcome back!</h2>
                  <p className="text-muted-foreground">Track your fitness journey today</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatsCard
                    label="Calories Burned"
                    value={totalCaloriesBurned}
                    unit="kcal"
                    icon={Flame}
                    accent="text-orange-400"
                  />
                  <StatsCard
                    label="Calories Consumed"
                    value={totalCaloriesConsumed}
                    unit="kcal"
                    icon={Apple}
                    accent="text-green-400"
                  />
                  <StatsCard
                    label="Workouts Today"
                    value={workouts.length}
                    unit="sessions"
                    icon={Activity}
                    accent="text-cyan-400"
                  />
                  <StatsCard
                    label="Net Balance"
                    value={Math.abs(calorieBalance)}
                    unit={calorieBalance > 0 ? "surplus" : "deficit"}
                    icon={TrendingUp}
                    accent={calorieBalance > 0 ? "text-red-400" : "text-green-400"}
                  />
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="w-5 h-5 primary-text" />
                        Recent Workouts
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {workouts.map((workout) => (
                        <div
                          key={workout.id}
                          className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-border/50"
                        >
                          <div>
                            <p className="font-medium">{workout.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {workout.duration}m • {workout.calories} kcal
                            </p>
                          </div>
                          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary">
                            {workout.type}
                          </span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Apple className="w-5 h-5 accent-text" />
                        Recent Meals
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {nutrition.map((meal) => (
                        <div
                          key={meal.id}
                          className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-border/50"
                        >
                          <div>
                            <p className="font-medium">{meal.meal}</p>
                            <p className="text-sm text-muted-foreground">
                              {meal.calories} kcal • {meal.protein}g protein
                            </p>
                          </div>
                          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-accent/20 text-accent">
                            logged
                          </span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-3">
                  <Button className="bg-primary hover:bg-primary/80 text-primary-foreground">
                    <Plus className="w-4 h-4 mr-2" />
                    Log Workout
                  </Button>
                  <Button className="bg-accent hover:bg-accent/80 text-accent-foreground">
                    <Plus className="w-4 h-4 mr-2" />
                    Log Meal
                  </Button>
                </div>
              </div>
            )}

            {activeTab === "workouts" && <WorkoutTracker workouts={workouts} setWorkouts={setWorkouts} />}
            {activeTab === "nutrition" && <NutritionLogger nutrition={nutrition} setNutrition={setNutrition} />}
            {activeTab === "analytics" && <ProgressChart workouts={workouts} nutrition={nutrition} />}
            {activeTab === "profile" && <ProfilePage workouts={workouts} nutrition={nutrition} />}
          </div>
        </main>
      </div>
    </div>
  )
}
