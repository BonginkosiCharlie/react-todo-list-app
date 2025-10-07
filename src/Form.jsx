/* eslint-disable react/prop-types */
import { useState } from "react";

export function Form({ onSubmit }) {
  const [item, setItem] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (item === "") return;
    onSubmit(item);
    setItem("");
  };

  return (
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
  );
}
