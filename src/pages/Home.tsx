import { useState, useMemo } from 'react';
import { useUsers } from '../context/UserContext';
import SearchBar from '../components/SearchBar';
import UserTable from '../components/UserTable';

function Home() {
  
  const { users, loading } = useUsers();
  
  const [searchBy, setSearchBy] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'company'>('name');
  const [isAsc, setIsAsc] = useState(true);

  const filterUsers = useMemo(() => {
    return users
      .filter((user) =>
        user.name.toLowerCase().includes(searchBy.toLowerCase()) ||
        user.email.toLowerCase().includes(searchBy.toLowerCase())
      )
      .sort((a, b) => {
        const valA = sortBy === 'name' ? a.name : a.company.name;
        const valB = sortBy === 'name' ? b.name : b.company.name;
        return isAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      });
  }, [users, searchBy, sortBy, isAsc]);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      
      <div className="max-w-5xl mx-auto mb-10 bg-white rounded-3xl shadow-sm border border-gray-100 p-2">
        <SearchBar 
          searchBy={searchBy} 
          setSearchBy={setSearchBy}
          sortBy={sortBy}
          setSortBy={setSortBy}
          isAsc={isAsc}
          setIsAsc={setIsAsc}
        />
      </div>

      <div className="max-w-5xl mx-auto">
        <UserTable users={filterUsers} />
      </div>
    </div>
  );
}

export default Home;