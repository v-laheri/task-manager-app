import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { Checkbox } from "../../components/ui/checkbox"
import { Badge } from "../../components/ui/badge"

type Task = { id: number; title: string; done: boolean; priority: "low" | "medium" | "high" }

export default function TaskTab() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState("")

  const addTask = () => {
    if (!newTask.trim()) return
    setTasks([...tasks, { id: Date.now(), title: newTask, done: false, priority: "medium" }])
    setNewTask("")
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input placeholder="New task..." value={newTask} onChange={(e) => setNewTask(e.target.value)} />
        <Button onClick={addTask}>Add</Button>
      </div>
      {tasks.map((task) => (
        <Card key={task.id}>
          <CardHeader className="flex justify-between">
            <CardTitle className={task.done ? "line-through text-muted-foreground" : ""}>{task.title}</CardTitle>
            <Badge variant="secondary">{task.priority}</Badge>
          </CardHeader>
          <CardContent>
            <Checkbox checked={task.done} onCheckedChange={() => setTasks(tasks.map(t => t.id === task.id ? { ...t, done: !t.done } : t))} />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
