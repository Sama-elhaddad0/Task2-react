import React from 'react'
import { getmealDetailes } from '@/services/mealDetailes'
import { MealDetailes } from '@/interfaces/details.interface'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export default async function Mealpage({ params }: { params: { mealId: string } }) {
  const mealDetailes: MealDetailes = await getmealDetailes(params.mealId)
  const ingredients: { name: string, measure: string }[] = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = mealDetailes[`strIngredient${i}`]
    const measure = mealDetailes[`strMeasure${i}`]
    if (ingredient) {
      ingredients.push({ name: ingredient, measure: measure || '' })
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 items-stretch min-h-screen">
    
      <div className="flex flex-col justify-center items-center bg-white rounded-lg shadow-md p-4">
        {mealDetailes.strMealThumb ? (
          <Image
            src={mealDetailes.strMealThumb}
            alt={mealDetailes.strMeal}
            width={400}
            height={400}
            className="rounded-lg shadow-lg"
          />
        ) : (
          <div className="w-[400px] h-[400px] bg-gray-200 flex items-center justify-center rounded-lg shadow-lg">
            No Image Available
          </div>
        )}
      </div>
      <div className="flex flex-col justify-between bg-white rounded-lg shadow-md p-6 font-cr">
        <div>
          <h1 className="text-2xl font-bold mb-4">{mealDetailes.strMeal}</h1>
          <p className="text-sm leading-relaxed">{mealDetailes.strInstructions}</p>
        </div>
        <div className="mt-6">
          <Button variant="default" className="mr-3">
            <a href={mealDetailes.strYoutube} target="_blank" rel="noopener noreferrer">YouTube</a>
          </Button>
          <Button variant="destructive">
            <a href={mealDetailes.strSource} target="_blank" rel="noopener noreferrer">Source</a>
          </Button>
        </div>
      </div>

      {/* المكونات */}
      <div className="flex flex-col bg-white rounded-lg shadow-md p-6 font-cr">
        <h2 className="text-xl font-bold mb-4">Ingredients</h2>
        <ul className="divide-y divide-gray-200">
          {ingredients.map((ingredient, index) => (
            <li key={index} className="py-2">{ingredient.name} - {ingredient.measure}</li>
          ))}
        </ul>
      </div>

    </div>
  )
}
