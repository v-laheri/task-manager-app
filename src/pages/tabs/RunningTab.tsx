import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"

type Run = { id: number; distance: number; time: string }

export default function RunningTab() {
  const [runs, setRuns] = useState<Run[]>([])
  const [distance, setDistance] = useState("")
  const [time, setTime] = useState("")

  const addRun = () => {
    if (!distance || !time) return
    setRuns([...runs, { id: Date.now(), distance: parseFloat(distance), time }])
    setDistance("")
    setTime("")
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input placeholder="Distance (km)" value={distance} onChange={(e) => setDistance(e.target.value)} />
        <Input placeholder="Time (e.g. 30m)" value={time} onChange={(e) => setTime(e.target.value)} />
        <Button onClick={addRun}>Log</Button>
      </div>
      {runs.map((run) => (
        <Card key={run.id}>
          <CardHeader>
            <CardTitle>{run.distance} km in {run.time}</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-sm text-gray-500">🏃 Logged run</span>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
