import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { BounceLoader } from 'react-spinners';

const Meals = () => {
  const [categoies, setCategoies] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState('ALL');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const getAllCategoies = async () => {
    try {
      const { data } = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/list.php?c=list`
      );
      setCategoies(data.meals);
    } catch (error) {
      console.log(error, 'from the meals');
    }
  };

  const getMeals = async (selectedCategories) => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `${
          selectedCategories === 'ALL'
            ? `https://www.themealdb.com/api/json/v1/1/search.php?s=`
            : `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategories}`
        }`
      );
      setMeals(data.meals);
    } catch (error) {
      console.log(error, 'from get meals');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllCategoies();
  }, []);

  useEffect(() => {
    getMeals(selectedCategories);
  }, [selectedCategories]);

  return (
    <>
      <div className="min-h-dvh">
        <h1 className="font-bold text-4xl ps-3 my-2">
          Learn, Cook, Eat Your Food
        </h1>

        <ul className="flex flex-wrap gap-2 text-2xl">
          <li
            onClick={() => {
              setSelectedCategories('ALL');
            }}
            className="border-[1px] p-1 rounded-2xl transition delay-50 duration-300 hover:translate-y-1 hover:scale-110 mx-1 cursor-pointer "
          >
            All
          </li>
          {categoies.map((categories, index) => (
            <li
              onClick={() => {
                setSelectedCategories(categories.strCategory);
              }}
              key={index}
              className="border-[1px] p-1 rounded-2xl transition delay-50 duration-300 hover:translate-y-1 hover:scale-110 mx-1 cursor-pointer"
            >
              {categories.strCategory}
            </li>
          ))}
        </ul>

        {loading === true ? <BounceLoader className='mx-auto'/> : <div className='flex flex-wrap py-10'>

            {meals.map(meal => <div key={meal.idMeal} className='sm:w-full md:w-[50%] lg:w-[33.3333%] xl:w-[25%] text-center p-4 '>

              <div className="inner bg-white rounded-2xl py-4">
              <img src={meal.strMealThumb} className=' rounded-full w-[50%] mx-auto' alt={meal.strMealThumb} />
              <h2>{meal.strMeal}</h2>
              {meal.strArea !== undefined && <h3>{meal.strArea}</h3> }
              <Link to={`/mealDetails/${meal.idMeal}`} className='bg-green-400 block w-fit mx-auto text-white rounded-2xl my-2 p-2'>View Recipe</Link>
              </div>
            </div>)}
          </div>}
      </div>
    </>
  );
};

export default Meals;
