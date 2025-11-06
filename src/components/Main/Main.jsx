import './Main.css'
import ShowMeals from './ShowMeals';
import Category from './Category';
import { useContext } from "react"
import { MyContext } from "../../App"
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Main(){

    const navigate = useNavigate()

    const {data,loadingMeals} = useContext(MyContext);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { setSearch,search } = useContext(MyContext);
    const closeMenu = () => setIsMenuOpen(false);

    const handleKeyDown = (e) => {
        if(e.key === "Enter"){
            navigate('/searchresults')
            closeMenu()
        }
    }
    return(
        <div className='main'>
            <div className='phone_input'>
                <input type="text" placeholder='Search...'
                className='input'
                onChange={(e)=>setSearch(e.target.value)}
                onKeyDown={handleKeyDown}/>
            </div>
        <div className="heropage">
            <h1>Explore</h1>
            <h1><span>Culinary</span> Insights</h1>
        </div>
        <div className="categories">
            <div>
                <h2>What to<span> Cook</span>?</h2>
            </div>

            <Category />

            <ShowMeals loadingMeals={loadingMeals} data={data}/>
        
        </div>
        </div>
    )
}

export default Main