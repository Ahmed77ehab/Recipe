import { Link, Outlet } from "react-router";
// import logo from '../../assets/logo-BfNap0Pe.png'
import Footer from "../Footer/Footer";
import SideBar from "../SideBar/SideBar";


export default function Layout() {
  return (
    <div className="flex min-h-dvh  ">
      <div className="w-full">
        <SideBar/>
        <div className="ms-[250px] bg-[#F4F2EE]">
          <div className="container">
            <Outlet/>
          </div>
        </div>
        <Footer/>
        
      </div>
    </div>
  )
}
