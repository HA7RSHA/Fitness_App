import { User, Mail, MapPin, Calendar, Award, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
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

interface ProfilePageProps {
  workouts: Workout[]
  nutrition: Meal[]
}

export default function ProfilePage({ workouts, nutrition }: ProfilePageProps) {
  const totalWorkouts = workouts.length
  const totalCaloriesBurned = workouts.reduce((sum, w) => sum + w.calories, 0)
  const averageWorkoutDuration =
    workouts.length > 0 ? Math.round(workouts.reduce((sum, w) => sum + w.duration, 0) / workouts.length) : 0
  const mealsLogged = nutrition.length
  const favoriteWorkoutType =
    workouts.length > 0
      ? Object.entries(
          workouts.reduce((acc: Record<string, number>, w) => {
            acc[w.type] = (acc[w.type] || 0) + 1
            return acc
          }, {}),
        ).sort(([, a], [, b]) => b - a)[0][0]
      : "N/A"

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-balance mb-2">Profile</h2>
        <p className="text-muted-foreground">Manage your fitness profile and settings</p>
      </div>

      {/* Profile Header */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary/20 to-accent/20" />
        <CardContent className="pt-0">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16 mb-6 md:mb-0">
            <div className="w-32 h-32 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center neon-glow border-4 border-card">
              <User className="w-16 h-16 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold">Alex Johnson</h1>
              <p className="text-muted-foreground">FitNerd Member • Joined November 2024</p>
            </div>
            <Button className="bg-accent hover:bg-accent/80 text-accent-foreground">
              <Settings className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Contact Info */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-muted/20 rounded-lg border border-border/50">
            <Mail className="w-5 h-5 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">alex.johnson@example.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-muted/20 rounded-lg border border-border/50">
            <MapPin className="w-5 h-5 text-accent" />
            <div>
              <p className="text-sm text-muted-foreground">Location</p>
              <p className="font-medium">San Francisco, CA</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-muted/20 rounded-lg border border-border/50">
            <Calendar className="w-5 h-5 text-cyan-400" />
            <div>
              <p className="text-sm text-muted-foreground">Member Since</p>
              <p className="font-medium">November 1, 2024</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fitness Stats */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Fitness Stats
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-muted/20 rounded-lg border border-border/50">
              <p className="text-sm text-muted-foreground mb-1">Total Workouts</p>
              <p className="text-3xl font-bold primary-text">{totalWorkouts}</p>
            </div>
            <div className="p-4 bg-muted/20 rounded-lg border border-border/50">
              <p className="text-sm text-muted-foreground mb-1">Calories Burned</p>
              <p className="text-3xl font-bold accent-text">{totalCaloriesBurned}</p>
            </div>
            <div className="p-4 bg-muted/20 rounded-lg border border-border/50">
              <p className="text-sm text-muted-foreground mb-1">Avg Duration</p>
              <p className="text-3xl font-bold text-cyan-400">{averageWorkoutDuration} min</p>
            </div>
            <div className="p-4 bg-muted/20 rounded-lg border border-border/50">
              <p className="text-sm text-muted-foreground mb-1">Meals Logged</p>
              <p className="text-3xl font-bold text-green-400">{mealsLogged}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg border border-border/50">
            <div>
              <p className="font-medium">Daily Calorie Goal</p>
              <p className="text-sm text-muted-foreground">Target intake per day</p>
            </div>
            <span className="text-lg font-bold primary-text">2,500 kcal</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg border border-border/50">
            <div>
              <p className="font-medium">Weekly Goal</p>
              <p className="text-sm text-muted-foreground">Workouts per week</p>
            </div>
            <span className="text-lg font-bold accent-text">5 sessions</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg border border-border/50">
            <div>
              <p className="font-medium">Favorite Workout</p>
              <p className="text-sm text-muted-foreground">Most logged type</p>
            </div>
            <span className="text-lg font-bold text-cyan-400 capitalize">{favoriteWorkoutType}</span>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="bg-card border-destructive/50">
        <CardHeader>
          <CardTitle className="text-destructive">Account Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            variant="outline"
            className="w-full border-muted-foreground text-foreground hover:bg-muted/20 bg-transparent"
          >
            Change Password
          </Button>
          <Button
            variant="outline"
            className="w-full border-destructive text-destructive hover:bg-destructive/10 bg-transparent"
          >
            Delete Account
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
