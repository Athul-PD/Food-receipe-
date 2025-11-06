import axios from 'axios'
import { createContext, useEffect, useState } from 'react'
import {createBrowserRouter,createRoutesFromElements,RouterProvider,Route} from 'react-router-dom';
import './App.css'
import Main from './components/Main/Main'
import AllReceipes from './components/Main/AllReceipes';
import Favourites from './components/Main/Favourites';
import Layout from './components/Main/Layout';
import About from './components/Main/About';
import Searchmeals from './components/Searchmeals';

export const MyContext = createContext();

function App() {

  const [search,setSearch] = useState(() => {
    try { return localStorage.getItem('search') || ''; } catch { return ''; }
  });
  const [selectedReceipe,setSelectedReceipe] = useState(null);
  const [favourites,setFavourites] = useState(() => {
    try {
      const raw = localStorage.getItem('favorites');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error('Failed to parse favourites from localStorage', e);
      return [];
    }
  });
  const [mealByName,setMealByName] = useState(() => {
    try { return localStorage.getItem('mealByName') || ''; } catch { return ''; }
  });
  const [data,setData] = useState([]);
  const [categories,setCategories] = useState([]);
  const [allmeals,setAllMeals] = useState([]);
  const [loading,setLoading] = useState(false);
  const [loadingMeals,setLoadingMeals] = useState(false);
  const [allmealsLoading,setAllLoadingMeals] = useState(false);



  const fetchingcategories = async() => {
    setLoading(true)
    try {
      const fetched = await axios.get('https://www.themealdb.com/api/json/v1/1/categories.php')
      if (fetched.data.categories) {
        setCategories(fetched.data.categories)
        // Set initial meal category if not already set
        if (!mealByName && fetched.data.categories.length > 0) {
          setMealByName(fetched.data.categories[0].strCategory)
        }
      } else {
        setCategories([])
      }
    } catch(err) {
      console.error('Categories Fetching Failed:', err.message)
      setCategories([])
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchingcategories()
  },[])

  // Persist favourites, search and selected category to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(favourites));
    } catch (e) {
      console.error('Failed to save favourites to localStorage', e);
    }
  }, [favourites]);

  useEffect(() => {
    try {
      localStorage.setItem('mealByName', mealByName || '');
    } catch (e) {
      console.error('Failed to save mealByName to localStorage', e);
    }
  }, [mealByName]);

  useEffect(() => {
    try {
      localStorage.setItem('search', search || '');
    } catch (e) {
      console.error('Failed to save search to localStorage', e);
    }
  }, [search]);

  const fetchingData = async(mealByName) => {
    if (!mealByName) {
      setData(null)
      return;
    }
    setLoadingMeals(true)
    try {
      const fetched = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealByName}`)
      setData(fetched.data.meals || [])
    } catch(err) {
      console.error('Meals Fetching Failed:', err.message)
      setData([])
    } finally {
      setLoadingMeals(false);
    }
  }

  useEffect(() => {
    fetchingData(mealByName)
  },[mealByName])

  const fetchingAllMealsinApi = async () => {
    const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');
    const allmealstemp = [];

    setAllLoadingMeals(true)

    try {
      for(const letter of letters) {
        try {
          const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`)
          if(res.data.meals) {
            allmealstemp.push(...res.data.meals)
          }
        } catch(letterErr) {
          console.error(`Error fetching meals for letter ${letter}:`, letterErr.message)
          continue;
        }
      }

      setAllMeals(allmealstemp)

    } catch(err) {
      console.error('Error fetching all meals:', err.message)
      setAllMeals([])
    } finally {
      setAllLoadingMeals(false)
    }
  }

  useEffect(() => {
    fetchingAllMealsinApi()
  },[])

  const router = createBrowserRouter(createRoutesFromElements(
    <>
    <Route element={<Layout />}>
      <Route path='/' element={<Main />}/>
      <Route path='about' element={<About />}/>
      <Route path='allreceipes' element={<AllReceipes />}/>
      <Route path='favourites' element={<Favourites />}/>
      <Route path='searchresults' element={<Searchmeals />}/>
    </Route>
    </>
  ))

  return(
    <MyContext.Provider value={{data,loading,setLoading,categories,fetchingData,setMealByName,loadingMeals,setFavourites,favourites,selectedReceipe,setSelectedReceipe,allmealsLoading,allmeals,setAllMeals,search,setSearch}}>
      <RouterProvider router={router}/>
      
    </MyContext.Provider>
  )
}

export default App
