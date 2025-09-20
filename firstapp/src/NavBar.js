// import './NavBar.css';
// const NavBar = () =>{
//     return(
//         <div className="navBar">
//         <div>
//             <div>Employee</div>
//         </div>
//             <div>
//                 <img src="#" />

//             </div>

//         </div>
//     );
// };
// export default NavBar;


import './NavBar.css';

const NavBar = () => {
    return (
        <div className="navBar">
            <div className="navTitle">Employee</div>
            <div className="navProfile">
                <img src="https://via.placeholder.com/40" alt="profile" className="profileImg" />
            </div>
        </div>
    );
};

export default NavBar;
