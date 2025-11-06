import { useContext, useEffect, useState } from "react";
import { MyContext } from "../../App";
import ShowMeals from "./ShowMeals";
import axios from 'axios';

function Favourites() {
    const { favourites, allmeals } = useContext(MyContext);
    const [favMeals, setFavMeals] = useState([]);
    const [loading, setLoading] = useState(false);

    const derivedFromAll = Array.isArray(allmeals) && Array.isArray(favourites)
        ? allmeals.filter(meal => favourites.includes(meal.idMeal))
        : [];

    useEffect(() => {
        const fetchFavs = async () => {
            if ((!allmeals || allmeals.length === 0) && Array.isArray(favourites) && favourites.length > 0) {
                setLoading(true);
                try {
                    const requests = favourites.map(id => axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`));
                    const results = await Promise.allSettled(requests);
                    const meals = results
                        .filter(r => r.status === 'fulfilled' && r.value.data && r.value.data.meals)
                        .map(r => r.value.data.meals[0]);
                    setFavMeals(meals);
                } catch (err) {
                    console.error('Failed to fetch favourite meals by id', err);
                    setFavMeals([]);
                } finally {
                    setLoading(false);
                }
            } else {
                setFavMeals([]);
            }
        }

        fetchFavs();
    }, [favourites, allmeals]);

    const dataToShow = derivedFromAll.length > 0 ? derivedFromAll : favMeals;

    return <ShowMeals data={dataToShow} loadingMeals={loading} />
}

export default Favourites;