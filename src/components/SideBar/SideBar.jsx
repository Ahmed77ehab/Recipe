import { NavLink } from 'react-router'
import logo from '../../assets/logo-BfNap0Pe.png'

const SideBar = () => {
  return (
    <>
        <div className='bg-[#F9FAFB] fixed top-0 left-0 bottom-0 w-[250px]'>
        <img src={logo} className='w-full hover:scale-75 hover:rotate-360 transition duration-1000' alt="website logo" />
        <ul className='px-3 '>
            <li className='text-center  py-2'>
                <NavLink className='  py-2 block border-[1px]  rounded-lg transition delay-50 duration-300 hover:translate-y-1 hover:scale-110 ' to={'/'}>Meals</NavLink>
            </li>
            <li className='text-center py-2'>
                <NavLink className=' py-2 block border-[1px]  rounded-lg transition delay-50 duration-300 hover:translate-y-1 hover:scale-110 ' to={'/ingrediant'}>Ingredients</NavLink>
            </li>
            <li className='text-center py-2'>
                <NavLink className=' py-2 block border-[1px]  rounded-lg transition delay-50 duration-300 hover:translate-y-1 hover:scale-110 ' to={'/area'}>Area</NavLink>
            </li>
        </ul>
        </div>
    </>
  )
}

export default SideBar




 {/* <aside className="bg-gray-100 h-full w-[250px] px-2 fixed bottom-0 left-0 top-0  ">
        <img src={logo} className="hover:scale-75 hover:rotate-360 transition duration-1000 w-4/4 my-5" alt="logo" />
        <div className="links flex flex-col space-y-4 ">
      <Link className="bg-[#F29724] rounded-lg py-2 text-center text-white transition delay-50 duration-300 hover:translate-y-1 hover:scale-110" to='/'>Meals</Link>
      <Link className="bg-[#F29724] rounded-lg py-2 text-center text-white transition delay-50 duration-300 hover:translate-y-1 hover:scale-110" to='/'>Ingrediant</Link>
          <Link className="bg-[#F29724] rounded-lg py-2 text-center text-white transition delay-50 duration-300 hover:translate-y-1 hover:scale-110" to='/'>Area</Link>
        </div>
      </aside> */}