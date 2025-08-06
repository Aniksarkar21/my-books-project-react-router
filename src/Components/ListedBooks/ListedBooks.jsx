import { useEffect, useState } from "react";
import Book from "../Book/Book";


const ListedBooks = () => {

    const [books, setBooks] = useState([]);

    useEffect(() => {
        fetch('data.json')
            .then(res => res.json())
            .then(data => setBooks(data))
    }, [])

    return (
        <div >
            <h2 className="text-6xl text-center">Books</h2>
            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-4 space-y-4">
                {
                    books.map(book => <Book book={book}></Book>)
                }
            </div>

        </div>
    );
};

export default ListedBooks;