import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs"
import { Button } from "../components/ui/button"
import TaskTab from "./tabs/TaskTab"
import HabitsTab from "./tabs/HabitTab"
import RunningTab from "./tabs/RunningTab"
import { useNavigate } from "react-router-dom"

export default function Dashboard({ onLogout }: { onLogout: () => void }) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold"> FlowTrack Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate("/profile")}>Profile</Button>
          <Button variant="destructive" onClick={onLogout}>Logout</Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="tasks" className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full max-w-md mx-auto">
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="habits">Habits</TabsTrigger>
          <TabsTrigger value="running">Running</TabsTrigger>
        </TabsList>

        <TabsContent value="tasks"><TaskTab /></TabsContent>
        <TabsContent value="habits"><HabitsTab /></TabsContent>
        <TabsContent value="running"><RunningTab /></TabsContent>
      </Tabs>
    </div>
  )
}
