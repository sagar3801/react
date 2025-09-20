import { useNavigate } from 'react-router-dom';
import './NaveBar.css';

const NaveBar = () =>{
    const navigate = useNavigate()
    const TaboneNavigate =() =>{
        navigate('/tabone')
    };
    const TabTwoNavigate =() =>{
        navigate('/tabtwo')
    };
    const TabThreeNavigate =() =>{
        navigate('/tabthree')
    };
    const TabFourNavigate =() =>{
        navigate('/tabfour')
    }
    const TabFiveNavigate =() =>{
        navigate('/tabfive')
    };


    return(
        <div className="naveCont">
            
            <div className="naveItem"  onClick={TaboneNavigate}> Tab One</div>
            <div className="naveItem"  onClick={TabTwoNavigate}> Tab Two</div>
            <div className="naveItem"  onClick={TabThreeNavigate}> Tab Three</div>
            <div className="naveItem"  onClick={TabFourNavigate}> Tab Four</div>
            <div className="naveItem"  onClick={TabFiveNavigate}> Tab Five</div>
        </div>
    )
}
export default  NaveBar