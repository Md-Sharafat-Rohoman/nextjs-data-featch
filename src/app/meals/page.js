import MealSearchInput from "./components/MealSearchInput";

export default async function MealsPage({ searchParams }) {
  // ১. searchParams await করুন
  const query = await searchParams;
  const search = query?.search || ""; 

  const fetchMeals = async () => {
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      const data = await res.json();
      
      return data?.meals || []; 
    } catch (error) {
      console.log("Fetch error:", error);
      return [];
    }
  };

  const meals = await fetchMeals();

  return (
    <div className="p-4">
      <div className="bg-green-500 text-center my-4 p-4 rounded">
        <MealSearchInput />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {meals && meals.length > 0 ? (
          meals.map((singleMeal) => (
            <div
              key={singleMeal.idMeal} 
              className="border border-gray-400 p-4 rounded-lg shadow-sm"
            >
              <p className="font-bold text-lg mb-2">{singleMeal.strMeal}</p>
              <p className="text-sm line-clamp-3 text-gray-600">
                {singleMeal.strInstructions}
              </p>
            </div>
          ))
        ) : (
          <div className="col-span-4 text-center py-10">
            <p className="text-red-500 font-bold text-xl">No meals found!</p>
            <p>Try searching for something else like 'Chicken' or 'Beef'.</p>
          </div>
        )}
      </div>
    </div>
  );
}