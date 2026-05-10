import { useUser } from '../hooks/useUser'

export default function Dashboard() {
  const { user, loading } = useUser()

  if (loading) {
    return <div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-5xl font-bold mb-12">Dashboard</h1>
        
        <div className="bg-gray-100 p-8 rounded-lg">
          {user?.role === 'ai_tools_member' && (
            <p className="text-gray-600">AI Tools Member Access Active</p>
          )}
          {user?.role === 'pro_member' && (
            <p className="text-gray-600">AI Pro Member Access Active</p>
          )}
          {user?.role === 'free_user' && (
            <p className="text-gray-600">Upgrade your membership to unlock more features.</p>
          )}
        </div>
      </div>
    </div>
  )
}
