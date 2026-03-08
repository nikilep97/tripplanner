import { useState } from 'react'

interface Activity {
  time: string
  location: string
  description: string
}

interface DayPlan {
  day: number
  activities: Activity[]
}

interface TripPlan {
  destination: string
  estimated_cost: string
  itinerary: DayPlan[]
}

export default function App() {
  const [destination, setDestination] = useState('')
  const [budget, setBudget] = useState('')
  const [days, setDays] = useState(1)
  const [plan, setPlan] = useState<TripPlan | null>(null)
  const [loading, setLoading] = useState(false)

  const generatePlan = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/plan_trip', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ destination, budget, days }),
      })
      const data = await response.json()
      setPlan(data)
    } catch (error) {
      console.error('Virhe:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f5f2] p-8 text-[#385144]">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Matkasuunnittelija</h1>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block mb-2 font-semibold">Kohde</label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Esim. Tokio"
                className="w-full border p-2 rounded bg-[#f8f5f2]"
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold">Budjetti</label>
              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="Esim. 1500 euroa"
                className="w-full border p-2 rounded bg-[#f8f5f2]"
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold">Päiviä</label>
              <input
                type="number"
                min="1"
                max="14"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full border p-2 rounded bg-[#f8f5f2]"
              />
            </div>
          </div>

          <button
            onClick={generatePlan}
            disabled={loading || !destination || !budget}
            className="w-full bg-[#385144] text-[#f8f5f2] py-3 rounded font-bold disabled:opacity-50"
          >
            {loading ? 'Suunnitellaan matkaa...' : 'Luo matkasuunnitelma'}
          </button>
        </div>

        {plan && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-3xl font-bold mb-2">{plan.destination}</h2>
            <p className="text-lg font-semibold mb-6">Arvioitu hinta: {plan.estimated_cost}</p>

            <div className="space-y-6">
              {plan.itinerary.map((dayPlan) => (
                <div key={dayPlan.day} className="border-l-4 border-[#385144] pl-4">
                  <h3 className="text-xl font-bold mb-4 bg-[#f8f5f2] inline-block px-3 py-1 rounded">
                    Päivä {dayPlan.day}
                  </h3>
                  <div className="space-y-4">
                    {dayPlan.activities.map((activity, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="font-bold w-32 shrink-0">{activity.time}</div>
                        <div>
                          <div className="font-semibold">{activity.location}</div>
                          <div>{activity.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}