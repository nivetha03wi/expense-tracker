import { useEffect, useState } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import Expenseform from './components/Expenseform'
import Expensechart from './components/Expensechart'
import TransactionList from './components/TransactionList'

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('expense-tracker-transactions')
    return saved ? JSON.parse(saved) : []
  })

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedMonth, setSelectedMonth] = useState('all')
  const [editingTransaction, setEditingTransaction] = useState(null)

  useEffect(() => {
    localStorage.setItem(
      'expense-tracker-transactions',
      JSON.stringify(transactions)
    )
  }, [transactions])

  const addTransaction = (transaction) => {
    if (editingTransaction) {
      setTransactions(prev =>
        prev.map(item =>
          item.id === editingTransaction.id
            ? { ...transaction, id: item.id }
            : item
        )
      )
      setEditingTransaction(null)
    } else {
      setTransactions(prev => [
        { ...transaction, id: crypto.randomUUID() },
        ...prev
      ])
    }
  }

  const deleteTransaction = (id) => {
    if (window.confirm('Delete this transaction?')) {
      setTransactions(prev => prev.filter(item => item.id !== id))
    }
  }

  const editTransaction = (transaction) => {
    setEditingTransaction(transaction)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const filteredTransactions = transactions.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesMonth =
      selectedMonth === 'all' ||
      item.date.startsWith(selectedMonth)

    return matchesSearch && matchesMonth
  })

  const income = transactions
    .filter(item => item.type === 'income')
    .reduce((sum, item) => sum + Number(item.amount), 0)

  const expenses = transactions
    .filter(item => item.type === 'expense')
    .reduce((sum, item) => sum + Number(item.amount), 0)

  const balance = income - expenses

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 md:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        <Dashboard
          balance={balance}
          income={income}
          expenses={expenses}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">

          <div className="lg:col-span-1">
            <Expenseform
              onSubmit={addTransaction}
              editingTransaction={editingTransaction}
              cancelEdit={() => setEditingTransaction(null)}
            />
          </div>

          <div className="lg:col-span-2">
            <Expensechart transactions={filteredTransactions} />
          </div>

        </div>

        <div className="mt-8">
          <TransactionList
            transactions={filteredTransactions}
            onEdit={editTransaction}
            onDelete={deleteTransaction}
          />
        </div>

        <footer className="py-8 text-center text-sm text-slate-400">
          Expense Tracker © 2026
        </footer>

      </div>
    </main>
  )
}

export default App