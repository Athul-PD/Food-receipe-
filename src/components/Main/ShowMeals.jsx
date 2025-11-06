import { useContext, useEffect, useState } from "react"
import { MyContext } from "../../App"
import { FaStar } from "react-icons/fa";
import ShowPopup from "./ShowPopup";
import oops from '../../assets/oops.png'
import { BeatLoader } from "react-spinners";

function ShowMeals({ data,loadingMeals }){

    const {selectedReceipe,setSelectedReceipe,setFavourites,favourites} = useContext(MyContext);

    const [fav,setFav] = useState('');

    const addToFavourites = (id) => {
        if(!favourites.includes(id)){
            setFav(id);
            setFavourites([...favourites,id])
        }else{
            setFav('');
            setFavourites(favourites.filter(fav => fav !== id))
        }
    }
    
    const showDetails = (receipe) => {
        setSelectedReceipe(receipe)
    }

  return (
    <>
    <div className="showmeals">
      {loadingMeals ? (<BeatLoader />) : data && data.length > 0 ? (data.map((item) => (
        <div key={item.idMeal} className="individual_receipe">
            <div>
                <h3>{item.strMeal}</h3>
            </div>
            <div>
                <img src={item.strMealThumb} alt={item.strTags} />
            </div>
            <div className="last_completeReceipe">
                <p onClick={()=> showDetails(item)}>See Complete Receipe</p>
                <FaStar  
                onClick={() => addToFavourites(item.idMeal)} size={16}
                className={favourites.includes(item.idMeal) ? 'added' : ''}
                />
            </div>
        </div>
      ))) : (<img className="oops" src={oops} alt="oops"></img>)}
    </div>
    {selectedReceipe && <ShowPopup />}
    </>
  )
}

export default ShowMeals
