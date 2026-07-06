import { useState } from 'react';
import Inventory from './components/Inventory';
import Groceries from './components/Groceries';
import Recipes from './components/Recipes';

function App() {
  const [activeTab, setActiveTab] = useState('inventory');

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">Household Manager</h1>

      <div className="flex justify-center space-x-4 mb-6">
        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-6 py-2 rounded-full font-semibold transition-colors ${activeTab === 'inventory' ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
        >
          Inventory
        </button>
        <button
          onClick={() => setActiveTab('groceries')}
          className={`px-6 py-2 rounded-full font-semibold transition-colors ${activeTab === 'groceries' ? 'bg-green-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
        >
          Groceries
        </button>
        <button
          onClick={() => setActiveTab('recipes')}
          className={`px-6 py-2 rounded-full font-semibold transition-colors ${activeTab === 'recipes' ? 'bg-purple-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
        >
          Recipes
        </button>
      </div>

      <div className="mt-4">
        {activeTab === 'inventory' && <Inventory />}
        {activeTab === 'groceries' && <Groceries />}
        {activeTab === 'recipes' && <Recipes />}
      </div>
    </div>
  );
}

export default App;
