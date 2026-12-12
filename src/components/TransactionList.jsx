import { Pencil, Trash2, Receipt } from 'lucide-react'

function TransactionList({ transactions, onEdit, onDelete }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-slate-800">
          Recent Transactions
        </h2>
        <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-600">
          {transactions.length} Transactions
        </span>
      </div>

      {transactions.length === 0 ? (
        <div className="py-12 text-center">
          <Receipt className="mx-auto mb-3 text-slate-300" size={40} />
          <p className="font-semibold text-slate-500">
            No transactions found
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Add a transaction to get started.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-sm text-slate-400">
                <th className="pb-4 font-medium">Transaction</th>
                <th className="pb-4 font-medium">Category</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium">Amount</th>
                <th className="pb-4 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map(item => (
                <tr key={item.id} className="border-b border-slate-50">
                  <td className="py-5 font-semibold text-slate-700">
                    {item.title}
                  </td>

                  <td className="py-5">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                      {item.category}
                    </span>
                  </td>

                  <td className="py-5 text-sm text-slate-500">
                    {item.date}
                  </td>

                  <td className={`py-5 font-bold ${
                    item.type === 'income'
                      ? 'text-emerald-600'
                      : 'text-rose-500'
                  }`}>
                    {item.type === 'income' ? '+' : '-'}
                    ₹{Number(item.amount).toLocaleString('en-IN')}
                  </td>

                  <td className="py-5">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onEdit(item)}
                        aria-label="Edit transaction"
                        className="rounded-lg bg-violet-50 p-2 text-violet-600 hover:bg-violet-100"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => onDelete(item.id)}
                        aria-label="Delete transaction"
                        className="rounded-lg bg-rose-50 p-2 text-rose-500 hover:bg-rose-100"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default TransactionList