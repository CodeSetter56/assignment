import { useParams, Link } from 'react-router-dom';
import { useUsers } from '../context/UserContext';
import { 
  ArrowLeft, Mail, Phone, Globe, Building, MapPin, Link as LinkIcon 
} from 'lucide-react';

function Profile() {
  const { id } = useParams();
  const { users, loading } = useUsers();

  const user = users.find((u) => u.id === Number(id));

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-4">
        <h2 className="text-2xl font-bold text-gray-800">User not found</h2>
        <Link to="/" className="text-orange-600 font-semibold hover:underline"> Back </Link>
      </div>
    );
  }

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=ffedd5&color=ea580c&size=128`;

  return (
    <div className="container mx-auto p-6">
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold mb-8 transition-transform hover:-translate-x-1"
      >
        <ArrowLeft size={20} /> Back
      </Link>

      <div className="bg-white rounded-3xl shadow-xl shadow-orange-100 border border-gray-200 ">
        <div className="p-8 border-b border-gray-300 flex flex-col justify-center md:justify-start md:flex-row items-center md:items-start gap-6">
          <img src={avatarUrl} alt={user.name} className="w-24 h-24 rounded-2xl border-2 border-orange-50 shadow-sm" />
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">{user.name}</h1>
            <p className="text-orange-600 text-lg font-medium mt-1">@{user.username.toLowerCase()}</p>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 gap-10">
          <div className="space-y-6">
            <h3 className="text-gray-400 uppercase text-xs font-black tracking-widest">Contact </h3>
            <div className="flex flex-col gap-4 md:flex-row md:gap-10">
              <div className="flex items-center gap-4 text-gray-700">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-600"><Mail size={18}/></div>
                <span className="font-medium">{user.email}</span>
              </div>
              <div className="flex items-center gap-4 text-gray-700">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-600"><Phone size={18}/></div>
                <span className="font-medium">{user.phone}</span>
              </div>
              <div className="flex items-center gap-4 text-gray-700">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-600"><LinkIcon size={18}/></div>
                <span className="font-medium">{user.website}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-gray-400 uppercase text-xs font-black tracking-widest">Location</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-600 mt-1"><MapPin size={18}/></div>
                <div>
                  <p className="font-medium">{user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-600 mt-1"><Globe size={18}/></div>
                <div>
                  <p className="text-sm text-gray-500">{user.address.geo.lat}</p>
                  <p className="text-sm text-gray-500 italic">{user.address.geo.lng}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-gray-400 uppercase text-xs font-black tracking-widest">Company</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-600 mt-1"><Building size={18}/></div>
                <div>
                  <p className="font-bold text-gray-900">{user.company.name}</p>
                  <span className="text-sm text-gray-500 italic">"{user.company.catchPhrase}"</span>
                  <p className="text-sm text-gray-700 ">{user.company.bs}</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
        <div className="bg-orange-600 h-2 w-full"></div>
      </div>
    </div>
  );
}

export default Profile;