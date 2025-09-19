import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"

type Habit = { id: number; title: string; streak: number }

export default function HabitsTab() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [newHabit, setNewHabit] = useState("")

  const addHabit = () => {
    if (!newHabit.trim()) return
    setHabits([...habits, { id: Date.now(), title: newHabit, streak: 0 }])
    setNewHabit("")
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input placeholder="New habit..." value={newHabit} onChange={(e) => setNewHabit(e.target.value)} />
        <Button onClick={addHabit}>Add</Button>
      </div>
      {habits.map((habit) => (
        <Card key={habit.id}>
          <CardHeader className="flex justify-between">
            <CardTitle>{habit.title}</CardTitle>
            <span> {habit.streak} days</span>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setHabits(habits.map(h => h.id === habit.id ? { ...h, streak: h.streak + 1 } : h))}>
              Mark Today
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
