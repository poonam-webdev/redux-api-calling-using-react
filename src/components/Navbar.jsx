import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <div id='home' className='flex justify-between items-center px-12 py-6'>
      <Link to='/' className='text-2xl font-medium'>Media Search</Link>
      <div className='flex gap-5 items-center'>
        <Link className='text-lg rounded bg-blue-900 px-3 py-1 active:scale-90' to='/'>Search</Link>
        <Link className='text-lg rounded bg-blue-900 px-3 py-1 active:scale-90' to='/collection'>Collection</Link>
      </div>
    </div>
  )
}

export default Navbar