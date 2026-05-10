import { PayPalButtonBlock } from '../components/PayPalButtonBlock'
import { useUser } from '../hooks/useUser'

const tools = [
  { id: 1, title: 'Tool 1', description: 'Tool description' },
  { id: 2, title: 'Tool 2', description: 'Tool description' },
  { id: 3, title: 'Tool 3', description: 'Tool description' },
]

export default function AITools() {
  const { user, loading } = useUser()

  if (loading) {
    return <div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>
  }

  const hasAccess = user?.role === 'ai_tools_member'

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-5xl font-bold text-center mb-12">
          AI Tools & Digital Products
        </h1>
        
        {!hasAccess ? (
          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-100 p-8 rounded-lg mb-8 text-center">
              <p className="text-gray-600 text-lg mb-6">
                This content requires an active AI Tools Membership.
              </p>
              <PayPalButtonBlock />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tools.map(tool => (
              <div key={tool.id} className="bg-gray-100 p-6 rounded-lg">
                <h2 className="text-2xl font-bold mb-4">{tool.title}</h2>
                <p className="text-gray-600 mb-6">{tool.description}</p>
                <PayPalButtonBlock />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
