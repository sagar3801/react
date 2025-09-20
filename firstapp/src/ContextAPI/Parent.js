import { createContext } from "react";
import ChildOne from "./ChildOne";

const data = "Hello from Parent"

export var MyContext = createContext(data);


const Parent = () => {
    return (
        < MyContext.Provider value={data}>
            <h1> Parent Component</h1>
            <ChildOne />
        </ MyContext.Provider>
    );
}
export default Parent;