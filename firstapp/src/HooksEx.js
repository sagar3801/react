import { useState } from 'react';

function HooksEx() {
  const[name, setName] = useState('Sagar');

  const HandleSwap = () => {setName(name=="sagar"?"Amait":"sagar");
 
};

  return (
    <div>
      <h2>Current Name: {name}</h2>
      <button onClick={HandleSwap}>Change Name</button>
    </div>
  );
}

export default HooksEx;
