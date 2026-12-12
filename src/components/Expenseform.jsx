import { useEffect, useState } from 'react'
import { PlusCircle } from 'lucide-react'

function Expenseform({ onSubmit, editingTransaction, cancelEdit }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')
  const [category, setCategory] = useState('Food')
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  )

  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title)
      setAmount(editingTransaction.amount)
      setType(editingTransaction.type)
      setCategory(editingTransaction.category)
      setDate(editingTransaction.date)
    }
  }, [editingTransaction])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title.trim() || !amount || Number(amount) <= 0) return

    onSubmit({
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date
    })

    setTitle('')
    setAmount('')
    setType('expense')
    setCategory('Food')
    setDate(new Date().toISOString().slice(0, 10))
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-slate-800">
        {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-600">
            Transaction Name
          </label>
          <input
            required
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="e.g. Grocery shopping"
            className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-600">
            Amount (₹)
          </label>
          <input
            required
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-600">
            Transaction Type
          </label>
          <select
            value={type}
            onChange={e => setType(e.target.value)}
            className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-violet-500"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-600">
            Category
          </label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-violet-500"
          >
            <option>Food</option>
            <option>Shopping</option>
            <option>Travel</option>
            <option>Entertainment</option>
            <option>Bills</option>
            <option>Health</option>
            <option>Salary</option>
            <option>Freelance</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-600">
            Date
          </label>
          <input
            required
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-violet-500"
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-700"
        >
          <PlusCircle size={19} />
          {editingTransaction ? 'Update Transaction' : 'Add Transaction'}
        </button>

        {editingTransaction && (
          <button
            type="button"
            onClick={cancelEdit}
            className="w-full rounded-xl border border-slate-200 py-3 font-semibold text-slate-600"
          >
            Cancel
          </button>
        )}

      </form>
    </div>
  )
}

export default Expenseform