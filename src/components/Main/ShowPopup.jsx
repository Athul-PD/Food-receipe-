import { useState,useEffect, useContext } from "react";
import { IoCloseCircleSharp } from "react-icons/io5";
import { MyContext } from "../../App";


function ShowPopup(){

    const {selectedReceipe,setSelectedReceipe} = useContext(MyContext);

    const [ing,setIng] = useState([]);
    const [measure,setMeasure] = useState([]);

    useEffect(() => {
    if (!selectedReceipe) return;

    const ingArr = [];
    const measureArr = [];

    for (let i = 1; i <= 20; i++) {
        const ingredient = selectedReceipe[`strIngredient${i}`];
        const measure = selectedReceipe[`strMeasure${i}`];

        if (ingredient && ingredient.trim() !== "") {
        ingArr.push(ingredient.trim());
        measureArr.push(measure && measure.trim() !== "" ? measure.trim() : "");
        }
    }

    setIng(ingArr);
    setMeasure(measureArr);
    }, [selectedReceipe]);

    if(!selectedReceipe) return null;

    return (
        <div className="popup-overlay">
            <div className="popup-content">
                <IoCloseCircleSharp 
                className="closeTab" 
                onClick={()=>setSelectedReceipe(null)}
                size={40}/>
                <h1>{selectedReceipe.strMeal}</h1>
                <div className="popup_top">
                        <h2>Ingredients</h2>
                    <div className="popup_top_sub">
                    <div className="left">
                        {ing.map((inc,i) =>(
                        <span key={i}>{inc}</span>
                        ))}
                        </div>
                        <div className="right">
                            {measure.map((mea,i) =>(
                            <span key={i}>{mea}</span>
                        ))}
                        </div>
                    <div className="image_div">
                        <img className="popup-image" src={selectedReceipe.strMealThumb} alt={selectedReceipe.strMeal} />
                    </div>
                    </div>
                </div>
                <div className="popup_bottom">
                    <h2>Instructions</h2>
                    <p>{selectedReceipe.strInstructions}</p>
                    <a href={selectedReceipe.strYoutube} target="_blank" rel="noopener noreferrer">YouTube : {selectedReceipe.strYoutube}</a>
                </div>
            </div>
        </div>
    )
}

export default ShowPopup