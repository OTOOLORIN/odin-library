// get references to DOM eleements
const deleteBtn = document.querySelector('.del');
const readStatus = document.querySelector('.read-status');
const allBooks = document.querySelector('.all-books')
// initialize library
const myLibrary = [];

function Book(id, title, author, pages, readStatus) {
    // do not run function if not called with 'new' keyword
    if (!new.target) {
        throw Error('You must use this function with the \'new\' keyword')
    }
    // set unique id for each book
    id = crypto.randomUUID();
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages,
    this.status = readStatus;
}

function addBookToLibrary(title, author, pages, readStatus) {
    const newBook = new Book(undefined, title, author, pages, readStatus);
    // add to library
    myLibrary.push(newBook);
}

addBookToLibrary('Harry Potter', 'J.K.K', 234, 'read');
addBookToLibrary('Can\'t hurt me', 'Sean', 100, 'reading');
addBookToLibrary('The Millionaire Mind', 'Eric', 150, 'reading');
console.log(myLibrary);

function createInfoTextNodes() {
    const info = ['title', 'author', 'page-count'];
    const infoTexts = [];
    for (let i of info) {
        // for each info, create a span element to contain it and add class for each
        const infoText = document.createElement('span');
        infoText.classList.add(i);
        infoTexts.push(infoText);
    }
    return infoTexts;
};

function createInfoContainer() {
    const paras = ['p', 'p', 'p'];
    const paraNodes = [];
    for (let p of paras) {
        // for each book, create 3 paragraphs to host its info
        console.log(p);
        const para = document.createElement(p);
        paraNodes.push(para);
    }
    return paraNodes;
}

console.log(createInfoContainer());
console.log(createInfoTextNodes());