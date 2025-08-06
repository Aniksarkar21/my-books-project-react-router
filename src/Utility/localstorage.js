const getStoredListedBook = () =>{
    const storedListedBook = localStorage.getItem('book-listed');

    if(storedListedBook){
        return JSON.parse(storedListedBook);
    }
    return [] ;
}

const saveListedBooks = id =>{
    const storedListedBooks = getStoredListedBook();
    const exists = storedListedBooks.find(bookId => bookId === id);
    if(!exists){
        storedListedBooks.push(id);
        localStorage.setItem('book-listed', JSON.stringify(storedListedBooks))
    }
}

export {getStoredListedBook, saveListedBooks}