import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

const Landing = () => {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/40 text-slate-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.10),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.08),_transparent_40%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-12 lg:px-10">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2">
          <div className="space-y-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm text-sky-700">
              <Sparkles className="h-4 w-4 text-sky-500" />
              Smart Hostel Management Platform
            </span>

            <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Simplify hostel life for every student and admin.
            </h1>

            <p className="max-w-xl text-base text-slate-600 sm:text-lg">
              Manage rooms, bookings, payments, and complaints in one smooth workflow.
              Start by logging in or create a new account to join now.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => navigate('/login')}
                className="rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-blue-700"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className="rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 shadow-md shadow-slate-200/50 transition-all hover:border-blue-400 hover:bg-blue-50"
              >
                Join Now
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-xl shadow-slate-300/20">
            <img
              src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80"
              alt="Modern hostel building"
              className="h-[460px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />
            <div className="absolute bottom-0 p-6 sm:p-7">
              <p className="text-sm font-medium text-sky-200">Comfort. Safety. Simplicity.</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                A better digital experience for hostel residents
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landing
