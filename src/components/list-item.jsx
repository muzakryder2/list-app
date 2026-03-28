import { FaCheckSquare, FaSquare, FaMinusCircle } from "react-icons/fa";

export const ListItem = ({ item, markItem, removeItem }) => {
  const { id, text, isChecked } = item;

  return (
    <li
      className={`w-full flex items-center justify-between gap-4 text-xl text-primary border border-primary rounded px-4 py-2 ${isChecked ? "bg-primary-muted/50" : "bg-white"}`}
      onClick={() => markItem(id)}
    >
      {isChecked ? <FaCheckSquare /> : <FaSquare />}
      <p className={`flex-1 capitalize ${isChecked && "line-through italic"}`}>
        {text}
      </p>
      <FaMinusCircle
        onClick={(e) => {
          e.stopPropagation();
          removeItem(id);
        }}
        className="text-danger"
      />
    </li>
  );
};
