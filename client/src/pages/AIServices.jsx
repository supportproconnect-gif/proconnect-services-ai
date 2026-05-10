import { PayPalButtonBlock } from '../components/PayPalButtonBlock'

const services = [
  { id: 1, title: 'Service 1', description: 'Service description' },
  { id: 2, title: 'Service 2', description: 'Service description' },
  { id: 3, title: 'Service 3', description: 'Service description' },
]

export default function AIServices() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-5xl font-bold text-center mb-12">
          AI Automation Services
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map(service => (
            <div key={service.id} className="bg-gray-100 p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">{service.title}</h2>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <PayPalButtonBlock />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
