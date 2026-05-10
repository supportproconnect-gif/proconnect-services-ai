import { useState } from 'react'

const contractors = [
  { id: 1, name: 'John Smith', trade: 'Roofing', city: 'Dallas, TX', phone: '(555) 123-4567' },
  { id: 2, name: 'Maria Garcia', trade: 'Plumbing', city: 'Austin, TX', phone: '(555) 234-5678' },
  { id: 3, name: 'Robert Johnson', trade: 'Electrical', city: 'Houston, TX', phone: '(555) 345-6789' },
]

export default function ContractorSearch() {
  const [search, setSearch] = useState('')

  const filtered = contractors.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.trade.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-5xl font-bold text-center mb-12">
          Find a Contractor
        </h1>
        
        <div className="mb-8 max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search by name, trade, or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>

        <div className="space-y-4">
          {filtered.map(contractor => (
            <div key={contractor.id} className="bg-gray-100 p-6 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="font-semibold">{contractor.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Trade</p>
                  <p className="font-semibold">{contractor.trade}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">City</p>
                  <p className="font-semibold">{contractor.city}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-semibold">{contractor.phone}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
