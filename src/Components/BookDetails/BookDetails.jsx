import { useLoaderData, useParams } from "react-router-dom";
import { saveListedBooks } from "../../Utility/localstorage";
import { toast, ToastContainer } from "react-toastify";


const BookDetails = () => {

    const books = useLoaderData();
    const { id } = useParams();
    const idInt = parseInt(id)
    const book = books.find(book => book.id === idInt);

    console.log(book)

        const  handleBookListed = () =>{
        saveListedBooks(id)
        toast('You have Book Listed')

    }

    return (
        <div className="flex gap-4 ml-4">
            
                <div className="border-2 rounded-[10px]">
                    <h2>Book Details</h2>
                    <img className="w-300" src={book.image} alt="" />
                </div>

        
            <div className="max-w-2xl mx-auto border-2 rounded-2xl space-x-4">
                <div className="ml-4">
                    <h2>side things</h2>
                    <p>{book.bookName}</p>
                    <p>{book.category}</p>
                    <p>Review: {book.review}</p>
                    <p>tags: {book.tags}</p>
                </div>
                <hr />
                <div className="ml-4">
                    <p>Number of Pages: {book.totalPages}</p>
                    <p>Publisher: {book.publisher}</p>
                    <p>Year of Publishing: {book.yearOfPublishing}</p>
                    <p>Rating: {book.rating}</p>
                    <div className="flex">
                        <button className="btn btn-primary" onClick={handleBookListed}>Read</button>
                        <button className="btn btn-primary ml-4">Wishlist</button>
                    </div>
                </div>
            </div>
            <ToastContainer></ToastContainer>
        </div>
    );
};

export default BookDetails;