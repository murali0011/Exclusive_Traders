import { useEffect, useMemo, useState } from 'react'
import data from '../data/basmati-prices.json'

const INR_PER_USD = 84 // simple static conversion for demo

export default function PriceTable({ compact = false }) {
  const [query, setQuery] = useState('')
  const [currency, setCurrency] = useState('INR')
  const [sortKey, setSortKey] = useState('variety')
  const [sortDir, setSortDir] = useState('asc')

  const items = useMemo(() => {
    let arr = data
      .filter(d => (
        d.variety.toLowerCase().includes(query.toLowerCase()) ||
        d.grade.toLowerCase().includes(query.toLowerCase()) ||
        d.origin.toLowerCase().includes(query.toLowerCase())
      ))
      .map(d => {
        const priceIn = currency === 'INR' ? d.price_inr : +(d.price_inr / INR_PER_USD).toFixed(2)
        return { ...d, price: priceIn }
      })

    arr.sort((a, b) => {
      let va = a[sortKey]
      let vb = b[sortKey]
      if (typeof va === 'string') { va = va.toLowerCase(); vb = vb.toLowerCase() }
      if (va < vb) return sortDir === 'asc' ? -1 : 1
      if (va > vb) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return arr
  }, [query, currency, sortKey, sortDir])

  const headers = [
    { key: 'variety', label: 'Variety' },
    { key: 'grade', label: 'Grade' },
    { key: 'price', label: `Price (${currency}) / kg` },
    { key: 'moq', label: 'MOQ (kg)' },
    { key: 'origin', label: 'Origin' },
    { key: 'harvest', label: 'Harvest' },
    { key: 'stock', label: 'Stock' },
  ]

  const onSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }

  const exportCSV = () => {
    const rows = [['Variety','Grade',`Price (${currency}) / kg`,'MOQ (kg)','Origin','Harvest','Stock']]
    items.forEach(r => rows.push([r.variety, r.grade, r.price, r.moq, r.origin, r.harvest, r.stock]))
    const csv = rows.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'basmati_prices.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className=" tw-min-h-screen tw-w-full tw-py-8 sm:tw-py-10 tw-px-4 sm:tw-px-6 tw-space-y-4">
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            -ms-overflow-style: none;  /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
          }
        `}
      </style>
      <div className="tw-flex tw-flex-col sm:tw-flex-row tw-gap-3 sm:tw-gap-4">
        <div className="tw-flex-1">
          <input
            className="tw-w-full tw-px-4 tw-py-2 tw-bg-gray-900 tw-text-yellow-400 tw-border tw-border-yellow-600 tw-rounded-lg tw-text-sm sm:tw-text-base tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-yellow-400"
            placeholder="Search variety / grade / origin..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
        <div className="tw-w-full sm:tw-w-48">
          <select
            className="tw-w-full tw-px-4 tw-py-2 tw-bg-gray-900 tw-text-yellow-400 tw-border tw-border-yellow-600 tw-rounded-lg tw-text-sm sm:tw-text-base tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-yellow-400"
            value={currency}
            onChange={e => setCurrency(e.target.value)}
          >
            <option>INR</option>
            <option>USD</option>
          </select>
        </div>
        <div className="tw-w-full sm:tw-w-auto">
          {!compact && (
            <button
              className="tw-w-full sm:tw-w-auto tw-px-6 tw-py-2 tw-bg-yellow-400 tw-text-black tw-rounded-lg tw-text-sm sm:tw-text-base tw-font-semibold tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 hover:tw-bg-yellow-300"
              onClick={exportCSV}
            >
              Export CSV
            </button>
          )}
        </div>
      </div>

      <div className="tw-h-[calc(100vh-12rem)] sm:tw-h-[calc(100vh-14rem)] tw-overflow-y-hidden no-scrollbar">
        <table className="tw-w-full tw-border-collapse tw-bg-gray-900 tw-text-yellow-400">
          <thead>
            <tr className="tw-bg-gray-800">
              {headers.map(h => (
                <th
                  key={h.key}
                  role="button"
                  onClick={() => onSort(h.key)}
                  className="tw-px-4 tw-py-2 tw-text-left tw-text-sm sm:tw-text-base tw-font-semibold tw-border tw-border-yellow-600 tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 hover:tw-text-yellow-300"
                >
                  {h.label} {sortKey === h.key ? (sortDir === 'asc' ? '▲' : '▼') : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((r, i) => (
              <tr key={i} className="odd:tw-bg-gray-800 even:tw-bg-gray-900">
                <td className="tw-px-4 tw-py-2 tw-border tw-border-yellow-600 tw-text-sm sm:tw-text-base">{r.variety}</td>
                <td className="tw-px-4 tw-py-2 tw-border tw-border-yellow-600 tw-text-sm sm:tw-text-base">{r.grade}</td>
                <td className="tw-px-4 tw-py-2 tw-border tw-border-yellow-600 tw-text-sm sm:tw-text-base">{r.price}</td>
                <td className="tw-px-4 tw-py-2 tw-border tw-border-yellow-600 tw-text-sm sm:tw-text-base">{r.moq}</td>
                <td className="tw-px-4 tw-py-2 tw-border tw-border-yellow-600 tw-text-sm sm:tw-text-base">{r.origin}</td>
                <td className="tw-px-4 tw-py-2 tw-border tw-border-yellow-600 tw-text-sm sm:tw-text-base">{r.harvest}</td>
                <td className="tw-px-4 tw-py-2 tw-border tw-border-yellow-600 tw-text-sm sm:tw-text-base">{r.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}