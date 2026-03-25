import { Search, ArrowUpAZ, ArrowDownZA } from 'lucide-react'

import type { SearchProps } from '../types'

function SearchBar({
  searchBy,
  setSearchBy,
  sortBy,
  setSortBy,
  isAsc,
  setIsAsc,
}: SearchProps) {
  return (
    <div className='p-4 w-full'>
      <form onSubmit={(e) => e.preventDefault()}>
        <div className='flex w-full shadow-sm border-2 border-orange-600 rounded-2xl overflow-hidden bg-white'>
          <input
            type='text'
            value={searchBy}
            onChange={(e) => setSearchBy(e.target.value)}
            className='block w-full px-4 py-3 focus:outline-none'
            placeholder='Search users...'
          />
          <button className='bg-orange-600 text-white px-8'>
            <Search />
          </button>
        </div>

        <div className='flex flex-col md:flex-row p-4 justify-center items-center gap-6'>
          <div className='w-full flex flex-col md:flex-row items-center gap-4 md:gap-8'>
            <span className='font-bold text-gray-700'>Sort by:</span>

            <div className='flex w-full md:flex-1 justify-between '>
              <div className='flex flex-col md:flex-row gap-1 md:gap-6'>
                <label className='flex items-center cursor-pointer'>
                  <input
                    type='radio'
                    name='sortBy'
                    checked={sortBy === 'name'}
                    onChange={() => setSortBy('name')}
                    className='accent-orange-600'
                  />
                  <span className='ml-2 font-medium'>Name</span>
                </label>
                <label className='flex items-center cursor-pointer'>
                  <input
                    type='radio'
                    name='sortBy'
                    checked={sortBy === 'company'}
                    onChange={() => setSortBy('company')}
                    className='accent-orange-600'
                  />
                  <span className='ml-2 font-medium'>Company</span>
                </label>
              </div>

              <button
                onClick={() => setIsAsc(!isAsc)}
                className='bg-orange-600 hover:bg-orange-700 text-white p-3 rounded-xl transition-all active:scale-95'
              >
                {isAsc ? <ArrowUpAZ size={24} /> : <ArrowDownZA size={24} />}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default SearchBar
