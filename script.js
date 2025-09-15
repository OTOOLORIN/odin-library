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

function createInfoTextNodes(book) {
    const info = ['title', 'author', 'pages'];
    const infoTexts = [];
    for (let i of info) {
        // for each info, create a span element to contain it and add class for each
        const infoText = document.createElement('span');
        infoText.classList.add(i);
        // populate each span with its corresponding info
        infoText.textContent = book[i];
        infoTexts.push(infoText);
    }
    return infoTexts;
};

function createInfoContainer(texts) {
    const paraNodes = [];
    const infoLabels = ['Title: ', 'Author: ', 'Pages: '];
    for (let text of texts) {
        // for each book, create 3 paragraphs to host its info
        const para = document.createElement('p');
        para.appendChild(text);
        paraNodes.push(para);
    };
            // add the book info label for each paragraph
    for (let i = 0; i < infoLabels.length; i++) {
        const label = document.createTextNode(infoLabels[i]);
        paraNodes[i].insertBefore(label, paraNodes[i].children[0]);
    }
    return paraNodes;
}
// console.log(createInfoElements())

const sample = {
    title: "Harry Potter",
    author: 'J.K.K',
    pages: 320,
    status: 'Reading'
}

console.log(createInfoContainer(createInfoTextNodes(sample)));
// console.log(createInfoContainer(createInfoTextNodes(sample)));
// displayBooks(myLibrary);
// console.log(createInfoTextNodes(sample));