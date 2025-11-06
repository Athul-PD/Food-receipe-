import { useContext, useEffect, useState } from "react"
import { MyContext } from "../../App"
import ShowMeals from "./ShowMeals";
import './AllReceipes.css';
import { BeatLoader } from "react-spinners";

function AllReceipes() {
    const {allmeals, allmealsLoading, setSelectedReceipe} = useContext(MyContext);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20;

    const indexOfLastMeal = currentPage * itemsPerPage;
    const indexOfFirstMeal = indexOfLastMeal - itemsPerPage;
    const currentMeals = allmeals ? allmeals.slice(indexOfFirstMeal, indexOfLastMeal) : [];
    const totalPages = allmeals ? Math.ceil(allmeals.length / itemsPerPage) : 0;

    useEffect(() => {
        setSelectedReceipe(null);
    },[setSelectedReceipe])

    // pagination...

    const handlePageChange = (pageNumber) => {
        if (pageNumber < 1 || pageNumber > totalPages) return;
        setCurrentPage(pageNumber);
        window.scrollTo(0, 0);
    };

    const getPageItems = () => {
        const pages = [];
        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
            return pages;
        }

        pages.push(1);
        const left = currentPage - 1;
        const right = currentPage + 1;

        if (currentPage <= 4) {
            for (let i = 2; i <= 5; i++) pages.push(i);
            pages.push('...');
        } else if (currentPage >= totalPages - 3) {
            pages.push('...');
            for (let i = totalPages - 4; i < totalPages; i++) pages.push(i);
        } else {
            pages.push('...');
            pages.push(left);
            pages.push(currentPage);
            pages.push(right);
            pages.push('...');
        }

        pages.push(totalPages);
        return pages;
    }

    const pageItems = getPageItems();

    return(
        <>
            {allmealsLoading ? (
                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <BeatLoader />
                </div>
            ) : (
                <>
                    <ShowMeals data={currentMeals} loadingMeals={allmealsLoading}/>

                    {totalPages > 1 && (
                        <div className="pagination">
                            <button 
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="pagination-button"
                            >
                                Prev
                            </button>

                            <div className="page-numbers">
                                {pageItems.map((item, idx) => (
                                    item === '...' ? (
                                        <span key={`e-${idx}`} className="ellipsis">{item}</span>
                                    ) : (
                                        <button
                                            key={item}
                                            className={`page-number ${currentPage === item ? 'active' : ''}`}
                                            onClick={() => handlePageChange(item)}
                                        >
                                            {item}
                                        </button>
                                    )
                                ))}
                            </div>

                            <button 
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="pagination-button"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}
        </>
    )
}

export default AllReceipes;