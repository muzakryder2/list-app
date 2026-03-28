import { ListItem } from "./list-item";

export const ItemsList = ({
  items,
  markItem,
  removeItem,
  removeCheckedItems,
  removeAllItems,
}) => {
  return (
    <div className="min-h-[calc(100vh-120px)] container mx-auto p-4 flex flex-col justify-between">
      <ul className="flex flex-col items-center gap-1">
        {items.map((item) => (
          <ListItem
            key={item.id}
            item={item}
            markItem={markItem}
            removeItem={removeItem}
          />
        ))}
      </ul>
      <div className="flex flex-col mt-4 space-y-2">
        <button
          onClick={removeCheckedItems}
          className="bg-orange-400 hover:bg-orange-600 text-white font-medium px-4 py-2 rounded-md transition"
        >
          Delete Checked Items
        </button>
        <button
          onClick={removeAllItems}
          className="bg-danger/75 hover:bg-danger text-white font-medium px-4 py-2 rounded-md transition"
        >
          Delete All Items
        </button>
      </div>
    </div>
  );
};
