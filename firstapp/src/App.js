// import Form from "./Form";
// import "./Form.css";
// function App() {
// return (
// <div>
//     <h1 style={{ textAlign: "center" }}> Form</h1>

//     {/* <HooksEx /> */}
//     <Form />
//     </div> );
// }

// export default App;


// App.js
// import Form from "./Form"; // import your form component
// import "./Form.css"; // import styles

// function App() {
// return (
//     <div>
//     <h1 style={{ textAlign: "center" }}>User Form</h1>
//       <Form />   {/* render form here */}
//     </div>
// );
// }

// export default App;


// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import TabFive from "./TabFive";
// import TabFour from "./TabFour";
// import TabOne from "./TabOne";
// import TabThree from "./TabThree";
// import TabTwo from "./TabTwo";


// const App =() =>{
//     return(
//         <>
//         <BrowserRouter>
//         <Routes>
//             <Route  path="/" element={ <TabOne/>}/>
//             <Route  path="/tabone" element={ <TabOne/>}/>
//             <Route  path="/tabtwo" element={ <TabTwo/>}/>
//             <Route  path="/tabthree" element={ <TabThree/>}/>
//             <Route  path="/tabfour" element={ <TabFour/>}/>
//             <Route  path="/tabfive" element={ <TabFive/>}/>
//             <Route  path="*" element={ <TabFive/>}/>
//         </Routes>

//         </BrowserRouter>

//         </>

//     )
// };
// export default App

import ExpUseRef from "./ExpUSeRef";
const App = () => {
    return (
        <div>
            {/*<NavBar />
            <Table />
            <Parent/>
            <ExpUseReducer/>*/}
            <ExpUseRef/>

        </div>
    )

}
export default App;






