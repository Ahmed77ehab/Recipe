import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router"

const MealDetails = () => {
  const [mealDetails , setMealDetails] = useState([])
  const [errorMessage , setErrorMessage] = useState('')
  console.log(errorMessage);
  
  const {id} = useParams()
  const getMealDetails = async (id) => {
    try {
      setErrorMessage('')
      const {data} = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      console.log(data.meals);
      if(data.meals === null){

        throw new Error ('no mela found by this Id')
      }
      setMealDetails(data.meals)
    } catch (error) {
      setErrorMessage(error.message)
    }
  }
  useEffect(() => {
    getMealDetails(id)
  },[])
  
  return (
    <div className="min-h-dvh">
      <div className="flex justify-center text-white   bg-red-700">
      {errorMessage && <p className="">{errorMessage}</p>}
      </div>
      {mealDetails.map(meal => <div key={meal.idMeal} className="pt-10">
        <h1 className=" font-bold text-5xl">{meal.strMeal}</h1>
        <img src={meal.strMealThumb} className="w-[50%]" alt={meal.strMealThumb}/>
        <p className="my-2">{meal.strInstructions}</p>
        <div className="flex gap-4 my-3">
        <Link className="bg-red-700 rounded-2xl p-3 block w-fit" to={meal.strYoutube}>Youtube</Link>
        {meal.strSource !== null && <Link className="bg-green-700 rounded-2xl p-3 block w-fit" to={meal.strSource}>Source</Link>}
        </div>
      </div>)}
    </div>
  )
}

export default MealDetails
