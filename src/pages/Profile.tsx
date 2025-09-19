import { Button } from "../components/ui/button"

export default function Profile({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 shadow-lg rounded-2xl w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-4">👤 Your Profile</h2>
        <p className="text-gray-600 mb-6">Email: user@example.com</p>
        <Button variant="destructive" onClick={onLogout}>Logout</Button>
      </div>
    </div>
  )
}
