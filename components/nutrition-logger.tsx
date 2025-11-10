"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Meal {
  id: number
  meal: string
  calories: number
  protein: number
}

interface NutritionLoggerProps {
  nutrition: Meal[]
  setNutrition: (nutrition: Meal[]) => void
}

export default function NutritionLogger({ nutrition, setNutrition }: NutritionLoggerProps) {
  const [formData, setFormData] = useState({ meal: "", calories: "", protein: "" })

  const handleAdd = () => {
    if (formData.meal && formData.calories && formData.protein) {
      const newMeal: Meal = {
        id: Date.now(),
        meal: formData.meal,
        calories: Number.parseInt(formData.calories),
        protein: Number.parseInt(formData.protein),
      }
      setNutrition([...nutrition, newMeal])
      setFormData({ meal: "", calories: "", protein: "" })
    }
  }

  const handleDelete = (id: number) => {
    setNutrition(nutrition.filter((m) => m.id !== id))
  }

  const totalCalories = nutrition.reduce((sum, m) => sum + m.calories, 0)
  const totalProtein = nutrition.reduce((sum, m) => sum + m.protein, 0)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-balance mb-2">Nutrition Logger</h2>
        <p className="text-muted-foreground">Track your daily meals and macros</p>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Add New Meal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <input
            type="text"
            placeholder="Meal name"
            value={formData.meal}
            onChange={(e) => setFormData({ ...formData, meal: e.target.value })}
            className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              placeholder="Calories"
              value={formData.calories}
              onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
              className="px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="number"
              placeholder="Protein (g)"
              value={formData.protein}
              onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
              className="px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Button onClick={handleAdd} className="w-full bg-accent hover:bg-accent/80 text-accent-foreground">
            <Plus className="w-4 h-4 mr-2" />
            Add Meal
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Card className="bg-card/50 border-border/50">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total Calories</p>
            <p className="text-2xl font-bold">{totalCalories}</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border/50">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total Protein</p>
            <p className="text-2xl font-bold">{totalProtein}g</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-3">
        {nutrition.map((meal) => (
          <div key={meal.id} className="p-4 bg-card border border-border rounded-lg flex items-center justify-between">
            <div>
              <p className="font-semibold">{meal.meal}</p>
              <p className="text-sm text-muted-foreground">
                {meal.calories} kcal • {meal.protein}g protein
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleDelete(meal.id)}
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
