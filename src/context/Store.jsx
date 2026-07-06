import { createContext, useState, useEffect } from 'react';

export const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem('inventory');
    return saved ? JSON.parse(saved) : [];
  });

  const [groceries, setGroceries] = useState(() => {
    const saved = localStorage.getItem('groceries');
    return saved ? JSON.parse(saved) : [];
  });

  const [recipes, setRecipes] = useState(() => {
    const saved = localStorage.getItem('recipes');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('groceries', JSON.stringify(groceries));
  }, [groceries]);

  useEffect(() => {
    localStorage.setItem('recipes', JSON.stringify(recipes));
  }, [recipes]);

  const addInventory = (item) => {
    setInventory([...inventory, { ...item, id: Date.now() }]);
  };

  const updateInventory = (id, updatedItem) => {
    setInventory(inventory.map(item => item.id === id ? { ...item, ...updatedItem } : item));
  };

  const deleteInventory = (id) => {
    setInventory(inventory.filter(item => item.id !== id));
  };

  const addGrocery = (item) => {
    setGroceries([...groceries, { ...item, id: Date.now() }]);
  };

  const updateGrocery = (id, updatedItem) => {
    setGroceries(groceries.map(item => item.id === id ? { ...item, ...updatedItem } : item));
  };

  const deleteGrocery = (id) => {
    setGroceries(groceries.filter(item => item.id !== id));
  };

  const addRecipe = (item) => {
    setRecipes([...recipes, { ...item, id: Date.now() }]);
  };

  const updateRecipe = (id, updatedItem) => {
    setRecipes(recipes.map(item => item.id === id ? { ...item, ...updatedItem } : item));
  };

  const deleteRecipe = (id) => {
    setRecipes(recipes.filter(item => item.id !== id));
  };

  return (
    <StoreContext.Provider value={{
      inventory, addInventory, updateInventory, deleteInventory,
      groceries, addGrocery, updateGrocery, deleteGrocery,
      recipes, addRecipe, updateRecipe, deleteRecipe
    }}>
      {children}
    </StoreContext.Provider>
  );
}
