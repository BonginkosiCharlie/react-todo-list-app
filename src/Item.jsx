/* eslint-disable react/prop-types */
export function Item({ id, title, completed, toggleItem, deleteItem }) {
  return (
    <li key={id} className='list-group-item'>
      <label htmlFor='item' className='form-label'>
        <input
          type='checkbox'
          onChange={(e) => toggleItem(id, e.target.checked)}
          checked={completed}
        />
        {title}
      </label>
      <button onClick={() => deleteItem(id)} className='btn btn-danger'>
        Delete Item
      </button>
    </li>
  );
}
