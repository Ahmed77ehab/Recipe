import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import Layout from './components/Layout/Layout'
import Meals from './components/Meals/Meals'
import Ingrediant from './components/Ingrediant/Ingrediant'
import Notfound from './components/Notfound/Notfound'

import Area from './components/Area/Area';
import MealDetails from './components/MealDetails/MealDetails';


const router = createBrowserRouter([
  {path: '/' , element: <Layout/> , children: [
    {index: true , element:<Meals/> },
    {path: 'ingrediant' , element:<Ingrediant/> },
    {path: 'area' , element:<Area/> },
    {path: "MealDetails/:id" , element: <MealDetails/>},
    {path: '*' , element:<Notfound/> },

  ]}
])

function App() {
  
 
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
