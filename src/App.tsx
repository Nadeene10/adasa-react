import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from './Components/Layout/Layout';
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Notfound from "./Components/Notfound/Notfound";
import Blog from "./Components/Blog/Blog";
import BlogDetails from "./Components/Blogdetails/Blogdetails";


const url = createBrowserRouter([
  {
    path: "", element: <Layout />, children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "blog", element: <Blog /> },
      { path: "blog/:slug", element: <BlogDetails /> },
      { path: "*", element: <Notfound /> },

    ]
  },
])


export default function App() {
  return (
    <>
      <RouterProvider router={url}></RouterProvider>

    </>
  )
}
