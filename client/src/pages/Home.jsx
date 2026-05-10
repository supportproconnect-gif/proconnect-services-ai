import { Link } from 'wouter'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-5xl font-bold text-center mb-12">
          AI Tools & Automations for Modern Businesses
        </h1>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center mb-12">
          <Link href="/ai-services">
            <a className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              AI Services
            </a>
          </Link>
          <Link href="/ai-tools">
            <a className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              AI Tools
            </a>
          </Link>
          <Link href="/contractor-search">
            <a className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Find a Contractor
            </a>
          </Link>
        </div>

        <div className="max-w-2xl mx-auto bg-gray-100 p-8 rounded-lg">
          <p className="text-gray-600 text-center">
            Description placeholder
          </p>
        </div>
      </div>
    </div>
  )
}
