import { MyContext } from '../../App'; 
import './Main.css'
import { useContext, useState, useEffect } from 'react';
import { BeatLoader } from "react-spinners";

function Category(){

    const {setMealByName, categories, loading} = useContext(MyContext);
    const [active, setActive] = useState('');

    useEffect(() => {
        if (categories && categories.length > 0 && !active) {
            itemClicked(categories[0].strCategory);
        }
    }, [categories]);

    const itemClicked = (name) => {
        setMealByName(name);
        setActive(name);
    }

  return (
        <div className='categories_items'>
            {loading ? (
                <div style={{ textAlign: 'center', width: '100%' }}>
                    <BeatLoader />
                </div>
            ) : categories && categories.length > 0 ? (
                categories.map((item) => (
                    <div 
                        className={`category ${item.strCategory === active ? 'active' : ''}`}
                        onClick={() => itemClicked(item.strCategory)}  
                        key={item.idCategory}
                    >
                        {item.strCategory}
                    </div>
                ))
            ) : (
                <p>No categories available</p>
            )}
        </div>
  )
}

export default Category
