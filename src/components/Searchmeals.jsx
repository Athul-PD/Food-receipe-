import { useContext, useEffect,useState } from "react";
import { MyContext } from "../App";
import ShowMeals from "./Main/ShowMeals";
import axios from "axios";
import { BeatLoader } from "react-spinners";

const Searchmeals = () => {

    const {search} = useContext(MyContext);

    const [loading,setLoading] = useState(false);
    const [searchResults,setResults] = useState([])

    const fetchingBySearching = async ()=>{
        setLoading(true)
    try{
      
        const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)

        setResults(res.data.meals)
        console.log(res.data.meals)

    }catch(err){
      console.error('Error',err)
    }finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchingBySearching()
  },[search])

  return (
    <div style={
      {
        textAlign: 'center'
      }
    }>
      {loading ? (
        <BeatLoader />
      ) : (
        <ShowMeals data={searchResults} loadingMeals={false}/>
      )}
    </div>
  );
};

export default Searchmeals;