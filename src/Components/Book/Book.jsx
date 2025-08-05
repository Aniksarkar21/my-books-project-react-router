import { Link } from "react-router-dom";


const Book = ({ book }) => {
    console.log(book)
    const { id, bookName, category, author, image, publisher, raview, tags, totalPages, yearOfPublishing, rating } = book;

    return (
      <div>
        <Link to={`/book/${id}`}>
                <div className="card bg-base-100 w-96 shadow-sm">
            <figure>
                <img
                    src={book.image}
                    alt="Shoes" />
            </figure>

            <div className="card-body">
                <div className="card-actions flex justify-around">
                    <button className="btn btn-primary">Young Adult</button>
                    <button className="btn btn-primary">Identity</button>
                </div>
                <h2 className="card-title">{bookName}</h2>
                <p>{tags}</p>
                <p>{author}</p>
                <div className="flex">
                    <p>{category}</p>
                    <p>{rating}</p>
                </div>

            </div>
        </div>
        </Link>
      </div>
    );
};

export default Book;