import { Item } from "./Item";

/* eslint-disable react/prop-types */
export function ItenmList({ items, toggleItem, deleteItem }) {
  return (
    <ul className='list-group'>
      {items.length === 0 && "No items"}
      {items.map((item) => {
        return (
          <Item
            {...item}
            key={item.id}
            toggleItem={toggleItem}
            deleteItem={deleteItem}
          />
        );
      })}
    </ul>
  );
}
