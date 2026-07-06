import { useState, useContext } from 'react';
import { StoreContext } from '../context/Store';

export default function Groceries() {
  const { groceries, addGrocery, updateGrocery, deleteGrocery } = useContext(StoreContext);
  const [englishName, setEnglishName] = useState('');
  const [tamilName, setTamilName] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateGrocery(editingId, { englishName, tamilName });
      setEditingId(null);
    } else {
      addGrocery({ englishName, tamilName });
    }
    setEnglishName('');
    setTamilName('');
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setEnglishName(item.englishName);
    setTamilName(item.tamilName || '');
  };

  return (
    <div className="p-4 bg-white rounded shadow-md mt-4">
      <h2 className="text-2xl font-bold mb-4">Grocery List</h2>

      <form onSubmit={handleSubmit} className="mb-6 flex gap-4">
        <input
          type="text"
          placeholder="English Name"
          value={englishName}
          onChange={(e) => setEnglishName(e.target.value)}
          className="border p-2 rounded flex-1"
          required
        />
        <input
          type="text"
          placeholder="Tamil Name"
          value={tamilName}
          onChange={(e) => setTamilName(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
          {editingId ? 'Update Grocery' : 'Add Grocery'}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={() => { setEditingId(null); setEnglishName(''); setTamilName(''); }}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        )}
      </form>

      <ul className="space-y-2">
        {groceries.map(item => (
          <li key={item.id} className="border p-4 rounded flex justify-between items-center bg-gray-50">
            <div>
              <p className="font-semibold text-lg">{item.englishName}</p>
              {item.tamilName && <p className="text-sm text-gray-600">{item.tamilName}</p>}
            </div>
            <div className="space-x-2">
              <button
                onClick={() => handleEdit(item)}
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => deleteGrocery(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
        {groceries.length === 0 && <p className="text-gray-500">No groceries in the list.</p>}
      </ul>
    </div>
  );
}
