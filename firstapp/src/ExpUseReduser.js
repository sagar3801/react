import { useReducer } from "react";

const initialState = {
    FirstName: "Sagar",
    LastName: "Singh",
};

const reducer = (state, action) => {
    switch (action.type) {
        case "set_fields":
            return {
                ...state,
                [action.field]: action.value,
            };
        default:
            return state;
    }
};

const ExpUseReducer = () => {
    const [state, dispatch] = useReducer(reducer, initialState);

    const handleChange = (e) => {
        dispatch({
            type: "set_fields",
            field: e.target.name,
            value: e.target.value,
        });
    };

    const handleSubmit = () => {
        console.log(state, "==state");
    };

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h1>ExpUseReducer</h1>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <input
                    type="text"
                    placeholder="FirstName"
                    name="FirstName"
                    value={state.FirstName}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    placeholder="LastName"
                    name="LastName"
                    value={state.LastName}
                    onChange={handleChange}
                />
                <button onClick={handleSubmit}>Login</button>
            </div>
        </div>
    );
};

export default ExpUseReducer;
