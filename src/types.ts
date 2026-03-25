export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: { 
        lat: string;
        lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export interface SearchProps {
  searchBy: string;
  setSearchBy: (v: string) => void;
  sortBy: 'name' | 'company';
  setSortBy: (v: 'name' | 'company') => void;
  isAsc: boolean;
  setIsAsc: (v: boolean) => void;
}
