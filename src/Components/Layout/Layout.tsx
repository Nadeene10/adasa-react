import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <Navbar />

      <main className=" pt-20 min-h-screen text-neutral-200">
        <Outlet />
      </main>
      <Footer />

    </>
  )
}
