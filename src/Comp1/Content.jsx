import React, { useState } from 'react';
import Shop from './Shop.jsx';
import { MdDelete } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { IoMdAdd } from "react-icons/io";

function DeleteButton({ onDelete }) {
  return (
    <button onClick={onDelete}>
      <MdDelete size={20} color="red" />
    </button>
  );
}

const Content = ({ user }) => {
  const [items, setItems] = useState([
    { id: 1, name: "john", studied: true },
    { id: 2, name: "saran", studied: false },
    { id: 3, name: "johnle", studied: true },
    { id: 4, name: "jeni", studied: true },
  ]);

  const [newItem, setNewitem] = useState("");
  const [editId, setEditId] = useState(null);

  const handleCheck = (id) => {
    const newListItem = items.map((item) =>
      item.id === id ? { ...item, studied: !item.studied } : item
    );
    setItems(newListItem);
  };

  const handleAdd = () => {
    if (!newItem.trim()) return;
    const newEntry = {
      id: items.length ? items[items.length - 1].id + 1 : 1,
      name: newItem,
      studied: false,
    };
    setItems([...items, newEntry]);
    setNewitem("");
  };

  const handleEdit = (item) => {
    setNewitem(item.name);
    setEditId(item.id);
  };

  const handleUpdate = () => {
    if (!newItem.trim() || editId === null) return;
    const updatedList = items.map((item) =>
      item.id === editId ? { ...item, name: newItem } : item
    );
    setItems(updatedList);
    setEditId(null);
    setNewitem("");
  };

  // Delete
  const handleDelete = (id) => {
    const remainingItems = items.filter((item) => item.id !== id);
    setItems(remainingItems);
  };

  return (
    <main>
      {/* <Shop /> */}
      <div>
        <input
          type="text"
          placeholder="enter the name"
          value={newItem}
          onChange={(e) => setNewitem(e.target.value)}
        />
        <button onClick={handleAdd}>
          <IoMdAdd /> Add
        </button>
        <button onClick={handleUpdate}>Update</button>
      </div>
      <ul>
        {items.map((item) => {
          return (
            <li key={item.id}>
              <input
                type="checkbox"
                checked={item.studied}
                onChange={() => handleCheck(item.id)}
              />
              <span>{item.name}</span>
              <button onClick={() => handleEdit(item)}>
                <CiEdit size={20} color="blue" />
              </button>
              <DeleteButton onDelete={() => handleDelete(item.id)} />
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default Content;
