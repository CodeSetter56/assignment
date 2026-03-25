import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div className='p-4 bg-orange-600 text-xl text-white font-bold shadow-lg'>
      <div className="flex justify-between">
        <Link to={"/"}> Dashboard</Link>
      </div>
    </div>
  )
}

export default Navbar