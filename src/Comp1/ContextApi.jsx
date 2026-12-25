import { useContext } from 'react';
import { Usercontext } from '../App.jsx';

function ContextApi() {
  const user = useContext(Usercontext);

  return (
    <div>
      <h2>Name: {user.Name}</h2>
      <p>Mobile: {user.Mobile}</p>
    </div>
  );
}

export default ContextApi; // <-- This line is currently missing in your file
