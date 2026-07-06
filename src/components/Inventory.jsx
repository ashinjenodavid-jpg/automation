import { useState, useContext } from 'react';
import { StoreContext } from '../context/Store';

export default function Inventory() {
  const { inventory, addInventory, updateInventory, deleteInventory } = useContext(StoreContext);
  const [name, setName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateInventory(editingId, { name, expiryDate });
      setEditingId(null);
    } else {
      addInventory({ name, expiryDate });
    }
    setName('');
    setExpiryDate('');
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setName(item.name);
    setExpiryDate(item.expiryDate);
  };

  return (
    <div className="p-4 bg-white rounded shadow-md mt-4">
      <h2 className="text-2xl font-bold mb-4">Inventory Manager</h2>

      <form onSubmit={handleSubmit} className="mb-6 flex gap-4">
        <input
          type="text"
          placeholder="Item Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded flex-1"
          required
        />
        <input
          type="date"
          value={expiryDate}
          onChange={(e) => setExpiryDate(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          {editingId ? 'Update Item' : 'Add Item'}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={() => { setEditingId(null); setName(''); setExpiryDate(''); }}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        )}
      </form>

      <ul className="space-y-2">
        {inventory.map(item => (
          <li key={item.id} className="border p-4 rounded flex justify-between items-center bg-gray-50">
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-gray-500">Expires: {item.expiryDate}</p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => handleEdit(item)}
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => deleteInventory(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
        {inventory.length === 0 && <p className="text-gray-500">No items in inventory.</p>}
      </ul>
    </div>
  );
}
