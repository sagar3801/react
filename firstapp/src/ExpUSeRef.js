import { useRef } from "react";

const ExpUseRef = () => {
    const firstNameRef = useRef(null);
    const lastNameRef = useRef(null);

    const handleSubmit = () => {
        firstNameRef.current.style.background = "red";
        const firstName = firstNameRef.current.value;
        const lastName = lastNameRef.current.value;
        console.log(`First Name : ${firstName}, Last Name : ${lastName}`);
    };

    return (
        <div>
            <h1>Example Of useRef</h1>
            <div style={{ display: "flex", gap: "10px" }}>
                <input
                    type="text"
                    placeholder="Enter Your First Name"
                    ref={firstNameRef}
                />
                <input
                    type="text"
                    placeholder="Enter Your Last Name"
                    ref={lastNameRef}
                />
                <button onClick={handleSubmit}>Submit</button>
            </div>
        </div>
    );
};

export default ExpUseRef;
