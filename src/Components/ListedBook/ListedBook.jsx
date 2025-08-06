import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { getStoredListedBook } from "../../Utility/localstorage";


const ListedBook = () => {
    const books = useLoaderData()

    const [listedBooks, setListedBook] = useState([]);
    const [displayBook, setDisplayBook] = useState([]);
    console.log(listedBooks)

    

    useEffect(()=>{
        const storedBookIds = getStoredListedBook();
        if(books.length > 0){
            // const bookListed = books.filter(books => storedBookIds.includes(books.id))
            
            const bookListed = [];
            for(const id of storedBookIds){
                const book = books.find(book =>book.id === id);
                if(book){
                    bookListed.push(book)
                }
            }
            setListedBook(bookListed);
            setDisplayBook(bookListed);
        }
        
    },[books])
    console.log(books)
    return (
        <div>
            <h1>listed book {listedBooks.length}</h1>
            <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src={displayBook.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">Card Title</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
            
        </div>
    );
};

export default ListedBook;