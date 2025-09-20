import React from 'react';
import { MyContext } from './Parent';

const ChildFive = () => {
    const data = React.useContext(MyContext);
    return (
        <MyContext>

            {data}
            {/* <MyContext.Consumer> ye use hota h jb value bala apply kre g hm {(value) => (
                <div>
                    <h2>ChildFive Component</h2>
                    <p>VAlue for Context : {value}</p>

                </div>
            )} */}
        </MyContext>
    );
};
export default ChildFive;