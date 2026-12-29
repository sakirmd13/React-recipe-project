import axios from "axios";
import { useEffect, useState } from "react";
import RecipeCard from "../Components/RecipeCard";
import Fuse from "fuse.js";

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");

  // Fetch recipes from API
  async function fetchRecipes(skipCount) {
    try {
      const { data } = await axios.get(
        `https://dummyjson.com/recipes?limit=6&skip=${skipCount}`,
      );

      setRecipes((prev) => [...prev, ...data.recipes]);
      setTotal(data.total);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    }
  }

  // Initial API call
  useEffect(() => {
    fetchRecipes(0);
  }, []);

  // Fuse.js configuration
  const fuse = new Fuse(recipes, {
    keys: ["name", "cuisine", "difficulty"],
    threshold: 0.4,
    ignoreLocation: true,
  });

  // Filter recipes
  const filteredRecipes = search
    ? fuse.search(search).map((result) => result.item)
    : recipes;

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      {/* Search Input */}
      <div className="max-w-md mx-auto mb-8">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search recipes..."
          className="w-full border border-border rounded px-3 py-2 bg-card text-text outline-none focus:border-accent"
        />
      </div>

      {/* Recipe Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {/* No Results */}
      {filteredRecipes.length === 0 && (
        <p className="text-center mt-8">No recipes found.</p>
      )}

      {/* Load More */}
      {!search && recipes.length < total && (
        <div className="text-center mt-8">
          <button
            type="button"
            className="bg-accent hover:bg-accent-hover text-white rounded px-6 py-2 font-medium"
            onClick={() => fetchRecipes(recipes.length)}
          >
            Load More
          </button>
        </div>
      )}
    </main>
  );
}

export default Home;
