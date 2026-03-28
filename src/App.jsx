import { useEffect, useState } from "react";
import { Header } from "./components/header";
import { ItemsList } from "./components/items-list";
import { AddItemForm } from "./components/add-item-form";

export default function App() {
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem("list-items");
    return savedItems ? JSON.parse(savedItems) : [];
  });

  useEffect(() => {
    localStorage.setItem("list-items", JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems((prevItems) => [...prevItems, item]);
  };

  const markItem = (itemId) => {
    setItems(
      items.map((item) =>
        item.id === itemId ? { ...item, isChecked: !item.isChecked } : item,
      ),
    );
  };

  const removeItem = (itemId) => {
    setItems(items.filter((item) => item.id !== itemId));
  };

  const removeCheckedItems = () => {
    setItems(items.filter((item) => item.isChecked === false));
  };

  const removeAllItems = () => {
    setItems([]);
  };

  return (
    <main className="relative bg-secondary-muted min-h-screen container mx-auto max-w-xl">
      <Header />
      <AddItemForm addItem={addItem} />
      <ItemsList
        items={items}
        removeCheckedItems={removeCheckedItems}
        removeAllItems={removeAllItems}
        markItem={markItem}
        removeItem={removeItem}
      />
    </main>
  );
}
