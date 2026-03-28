import { useState } from "react";
import { FaPlus } from "react-icons/fa";

export const AddItemForm = ({ addItem }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text || text.trim() === "") {
      return;
    }

    const newItem = {
      id: crypto.randomUUID(),
      text,
      isChecked: false,
    };

    addItem(newItem);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="px-4 py-2 flex flex-row gap-1">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add item..."
        className="border-b flex-1 px-1 text-xl outline-none"
      />

      <button
        type="submit"
        className="bg-green-400 hover:bg-green-600 text-white font-medium px-4 py-2 rounded-md transition"
      >
        <FaPlus />
      </button>
    </form>
  );
};
