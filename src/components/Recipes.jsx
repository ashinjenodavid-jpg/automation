import { useState, useContext } from 'react';
import { StoreContext } from '../context/Store';

export default function Recipes() {
  const { recipes, addRecipe, updateRecipe, deleteRecipe } = useContext(StoreContext);
  const [name, setName] = useState('');
  const [itemsUsed, setItemsUsed] = useState('');
  const [instructions, setInstructions] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateRecipe(editingId, { name, itemsUsed, instructions });
      setEditingId(null);
    } else {
      addRecipe({ name, itemsUsed, instructions });
    }
    setName('');
    setItemsUsed('');
    setInstructions('');
  };

  const handleEdit = (recipe) => {
    setEditingId(recipe.id);
    setName(recipe.name);
    setItemsUsed(recipe.itemsUsed || '');
    setInstructions(recipe.instructions || '');
  };

  return (
    <div className="p-4 bg-white rounded shadow-md mt-4">
      <h2 className="text-2xl font-bold mb-4">Recipes</h2>

      <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-4">
        <input
          type="text"
          placeholder="Recipe Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          placeholder="Items Used (e.g. Tomato, Onion)"
          value={itemsUsed}
          onChange={(e) => setItemsUsed(e.target.value)}
          className="border p-2 rounded"
        />
        <textarea
          placeholder="Instructions"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          className="border p-2 rounded h-24"
        />
        <div className="flex gap-2">
          <button type="submit" className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600">
            {editingId ? 'Update Recipe' : 'Add Recipe'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => { setEditingId(null); setName(''); setItemsUsed(''); setInstructions(''); }}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recipes.map(recipe => (
          <div key={recipe.id} className="border p-4 rounded bg-gray-50 flex flex-col">
            <h3 className="text-xl font-bold mb-2">{recipe.name}</h3>
            {recipe.itemsUsed && (
              <p className="text-sm mb-2 text-gray-700"><strong>Items:</strong> {recipe.itemsUsed}</p>
            )}
            {recipe.instructions && (
              <p className="text-sm whitespace-pre-wrap mb-4 text-gray-600 flex-1">{recipe.instructions}</p>
            )}
            <div className="space-x-2 mt-auto pt-2 border-t border-gray-200">
              <button
                onClick={() => handleEdit(recipe)}
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => deleteRecipe(recipe.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      {recipes.length === 0 && <p className="text-gray-500 mt-4">No recipes saved.</p>}
    </div>
  );
}
