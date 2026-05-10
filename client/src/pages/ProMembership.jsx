import { PayPalButtonBlock } from '../components/PayPalButtonBlock'
import { useUser } from '../hooks/useUser'

export default function ProMembership() {
  const { user, loading } = useUser()

  if (loading) {
    return <div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>
  }

  const hasAccess = user?.role === 'pro_member'

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-5xl font-bold text-center mb-12">
          AI Pro Membership
        </h1>
        
        {!hasAccess ? (
          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-100 p-8 rounded-lg mb-8 text-center">
              <p className="text-gray-600 text-lg mb-6">
                Become an AI Pro Member to access this content.
              </p>
              <PayPalButtonBlock />
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto bg-gray-100 p-8 rounded-lg">
            <p className="text-gray-600 text-center">
              Description placeholder
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
