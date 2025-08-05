import { useLoaderData, useParams } from "react-router-dom";


const BookDetails = () => {

    const books = useLoaderData();
    const { id } = useParams();
    const idInt = parseInt(id)
    const book = books.find(book => book.id === idInt);

    console.log(book)
    return (
        <div className="flex gap-4">
            <div className="max-w-5xl">
                <div className="w-[573] h-[711]">
                    <h2>Book Details</h2>
                    <img src={book.image} alt="" />
                </div>

            </div>
            <div className="max-w-4xl">
                <div>
                    <h2>side things</h2>
                    <p>{book.bookName}</p>
                    <p>{book.category}</p>
                    <p>Review: {book.review}</p>
                    <p>tags: {book.tags}</p>
                </div>
                <hr />
                <div>
                    <p>Number of Pages: {book.totalPages}</p>
                    <p>Publisher: {book.publisher}</p>
                    <p>Year of Publishing: {book.yearOfPublishing}</p>
                    <p>Rating: {book.rating}</p>
                    <div className="flex">
                        <button>Read</button>
                        <button>Wishlist</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;