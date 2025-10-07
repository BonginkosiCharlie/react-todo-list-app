import { useEffect, useState } from "react";
import { Form } from "./Form";
import { ItenmList } from "./ItemList";

export default function App() {
  /* 
    1. Hooks at the top
  */

  // const [item, setItem] = useState("");
  // const [items, setItems] = useState([]);

  const [items, setItems] = useState(() => {
    const localValue = localStorage.getItem("ITEMS");
    if (localValue == null) return [];
    return JSON.parse(localValue);
  });

  useEffect(() => {
    localStorage.setItem("ITEMS", JSON.stringify(items));
  }, [items]);

  /* 
    2. Helper functions
  */

  /*
  const handleSubmit = (e) => {
    e.preventDefault();
    setItems((currentItems) => {
      return [
        ...currentItems,
        { id: crypto.randomUUID(), title: item, completed: false },
      ];
    });
    setItem("");
  };
  */

  const addItem = (title) => {
    setItems((currentItems) => {
      return [
        ...currentItems,
        { id: crypto.randomUUID(), title, completed: false },
      ];
    });
  };

  const toggleItem = (id, completed) => {
    setItems((currentItems) => {
      return currentItems.map((item) => {
        if (item.id === id) {
          return { ...item, completed };
        }
        return item;
      });
    });
  };

  const deleteItem = (id) => {
    setItems((currentItems) => {
      return currentItems.filter((item) => item.id !== id);
    });
  };

  /* 
    3. Returned JSX value
  */

  return (
    <>
      {/*
      <form onSubmit={handleSubmit}>
        <div className='mb-3'>
          <label htmlFor='item' className='item-label'>
            New Item
          </label>
          <input
            value={item}
            onChange={(e) => setItem(e.target.value)}
            type='text'
            className='form-control'
            id='item'
            aria-describedby='item'
          />
        </div>
        <button className='btn btn-primary'>Add Item</button>
      </form>
      <h1 className='display-3'>Todo List</h1>
      <ul className='list-group'>
        {items.length === 0 && "No items"}
        {items.map((item) => {
          return (
            <li key={item.id} className='list-group-item'>
              <label htmlFor='item' className='form-label'>
                <input
                  type='checkbox'
                  onChange={(e) => toggleItem(item.id, e.target.checked)}
                  checked={item.completed}
                />
                {item.title}
              </label>
              <button
                onClick={() => deleteItem(item.id)}
                className='btn btn-danger'
              >
                Delete Item
              </button>
            </li>
          );
        })}
      </ul>
      */}

      <div className='container'>
        <Form onSubmit={addItem} />
        <h1 className='display-3'>Todo List</h1>
        <ItenmList
          items={items}
          toggleItem={toggleItem}
          deleteItem={deleteItem}
        />
      </div>
    </>
  );
}
