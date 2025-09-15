// initialize library
const myLibrary = [];

function Book(id=1, title, author, pages, readStatus) {
    // set unique id for each book
    id = crypto.randomUUID();
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages,
    this.status = readStatus;
}