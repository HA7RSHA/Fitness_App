"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Workout {
  id: number
  name: string
  calories: number
  duration: number
  type: string
}

interface WorkoutTrackerProps {
  workouts: Workout[]
  setWorkouts: (workouts: Workout[]) => void
}

export default function WorkoutTracker({ workouts, setWorkouts }: WorkoutTrackerProps) {
  const [formData, setFormData] = useState({ name: "", calories: "", duration: "", type: "cardio" })

  const handleAdd = () => {
    if (formData.name && formData.calories && formData.duration) {
      const newWorkout: Workout = {
        id: Date.now(),
        name: formData.name,
        calories: Number.parseInt(formData.calories),
        duration: Number.parseInt(formData.duration),
        type: formData.type,
      }
      setWorkouts([...workouts, newWorkout])
      setFormData({ name: "", calories: "", duration: "", type: "cardio" })
    }
  }

  const handleDelete = (id: number) => {
    setWorkouts(workouts.filter((w) => w.id !== id))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-balance mb-2">Workout Tracker</h2>
        <p className="text-muted-foreground">Log and track your exercise sessions</p>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Add New Workout</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <input
            type="text"
            placeholder="Workout name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="grid grid-cols-3 gap-4">
            <input
              type="number"
              placeholder="Calories"
              value={formData.calories}
              onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
              className="px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="number"
              placeholder="Duration (min)"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option>cardio</option>
              <option>strength</option>
              <option>flexibility</option>
            </select>
          </div>
          <Button onClick={handleAdd} className="w-full bg-primary hover:bg-primary/80 text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            Add Workout
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {workouts.map((workout) => (
          <div
            key={workout.id}
            className="p-4 bg-card border border-border rounded-lg flex items-center justify-between"
          >
            <div>
              <p className="font-semibold">{workout.name}</p>
              <p className="text-sm text-muted-foreground">
                {workout.duration}m • {workout.calories} kcal • {workout.type}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleDelete(workout.id)}
              className="text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
