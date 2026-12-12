import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Search,
  CalendarDays
} from 'lucide-react'

function Dashboard({
  balance,
  income,
  expenses,
  searchTerm,
  setSearchTerm,
  selectedMonth,
  setSelectedMonth
}) {
  const cards = [
    {
      title: 'Total Balance',
      amount: balance,
      icon: Wallet,
      color: 'bg-violet-100 text-violet-600'
    },
    {
      title: 'Total Income',
      amount: income,
      icon: TrendingUp,
      color: 'bg-emerald-100 text-emerald-600'
    },
    {
      title: 'Total Expenses',
      amount: expenses,
      icon: TrendingDown,
      color: 'bg-rose-100 text-rose-600'
    }
  ]

  return (
    <>
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800">
            Expense Tracker
          </h1>
          <p className="mt-1 text-slate-500">
            Manage your money, track your future.
          </p>
        </div>

        <div className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-violet-600 shadow-sm">
          Personal Finance
        </div>
      </header>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => {
          const Icon = card.icon

          return (
            <div key={index} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="font-medium text-slate-500">{card.title}</p>
                <div className={`rounded-xl p-3 ${card.color}`}>
                  <Icon size={22} />
                </div>
              </div>

              <h2 className="mt-5 text-3xl font-bold text-slate-800">
                ₹{card.amount.toLocaleString('en-IN', {
                  minimumFractionDigits: 2
                })}
              </h2>
            </div>
          )
        })}
      </section>

      <section className="mt-8 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-slate-400" size={19} />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-violet-500"
          />
        </div>

        <div className="relative sm:w-56">
          <CalendarDays className="absolute left-3 top-3 text-slate-400" size={19} />
          <input
            type="month"
            value={selectedMonth === 'all' ? '' : selectedMonth}
            onChange={e => setSelectedMonth(e.target.value || 'all')}
            className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 outline-none focus:border-violet-500"
          />
          <button
            onClick={() => setSelectedMonth('all')}
            className="mt-2 text-xs font-semibold text-violet-600"
          >
            Show all months
          </button>
        </div>
      </section>
    </>
  )
}

export default Dashboard