import { useState, useEffect } from 'react'
import type { User } from '../types'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function UserTable({ users }: { users: User[] }) {
  
  const navigate = useNavigate()
  const [currPage, setCurrPage] = useState(1)
  
  const rowsPerPage = 6
  const rowHeight = 64

  useEffect(() => {
    setCurrPage(1)
  }, [users])

  const idxLastRow = currPage * rowsPerPage
  const idxFirstRow = idxLastRow - rowsPerPage
  const currRows = users.slice(idxFirstRow, idxLastRow)
  const totalPages = Math.ceil(users.length / rowsPerPage) || 1

  return (
    <div className='flex flex-col gap-4'>
      
      <div className='flex flex-col gap-2 md:flex-row md:justify-between items-center px-2'>
        <h2 className='text-3xl font-bold text-orange-600'>Users</h2>

        <div className='flex items-center gap-4'>
          <span className='text-sm text-gray-500'>
            Page {currPage} of {totalPages}
          </span>
          <div className='flex gap-2'>
            <button
              onClick={() => setCurrPage((p) => Math.max(1, p - 1))}
              disabled={currPage === 1}
              className='p-1 rounded hover:bg-orange-100 disabled:opacity-30'
            >
              <ChevronLeft className='text-orange-600' />
            </button>
            <button
              onClick={() => setCurrPage((p) => Math.min(totalPages, p + 1))}
              disabled={currPage === totalPages}
              className='p-1 rounded hover:bg-orange-100 disabled:opacity-30'
            >
              <ChevronRight className='text-orange-600' />
            </button>
          </div>
        </div>
      </div>

      <div className='overflow-hidden rounded-xl border border-gray-200 shadow-sm bg-white'>
        <div className='overflow-x-auto'>
          <table className='w-full text-left text-sm text-gray-700 min-w-150 md:min-w-full'> 
            <thead className='bg-orange-600 text-xs uppercase text-white font-semibold'>
              <tr>
                <th className='px-6 py-4 whitespace-nowrap'>Name</th>
                <th className='px-6 py-4 whitespace-nowrap'>Email</th>
                <th className='px-6 py-4 whitespace-nowrap'>Phone Number</th>
                <th className='px-6 py-4 whitespace-nowrap'>Company</th>
              </tr>
            </thead>
            
            <tbody className='divide-y divide-gray-100'>
              {currRows.map((user) => (
                <tr
                  key={user.id}
                  onClick={() => navigate(`/${user.id}`)}
                  className='hover:bg-orange-50 h-16 transition-colors cursor-pointer'
                >
                  <td className='px-6 py-4 font-medium whitespace-nowrap'>{user.name}</td>
                  <td className='px-6 py-4 font-medium whitespace-nowrap'>{user.email}</td>
                  <td className='px-6 py-4 font-medium whitespace-nowrap'>{user.phone}</td>
                  <td className='px-6 py-4 font-medium whitespace-nowrap'>{user.company.name}</td>
                </tr>
              ))}
      
              {Array.from({ length: rowsPerPage - currRows.length }).map((_, i) => (
                <tr key={`ghost-${i}`} style={{ height: rowHeight }}>
                  <td colSpan={4}></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
export default UserTable
