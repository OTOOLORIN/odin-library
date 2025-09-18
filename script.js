// get references to DOM eleements
const allBooks = document.querySelector('.all-books');
const newBookForm = document.querySelector('.new-book');
const showFormBtn = document.querySelector('.show-dialog');
const closeFormBtn = document.querySelector('[data-close]');
const formDialog = document.querySelector('#form-dialog');
// initialize library
const myLibrary = [];

function Book(title, author, pages, readStatus) {
    // do not run function if not called with 'new' keyword
    if (!new.target) {
        throw Error('You must use this function with the \'new\' keyword')
    }
    // set unique id for each book
    this.id = crypto.randomUUID();

    this.title = formatText(title);
    this.author = formatText(author);
    this.pages = pages,
    this.status = readStatus;
}

Book.prototype.toggleReadStatus = function() {
    const initialStatus = this.status;
    this.status =
        initialStatus === 'Read' ? 'Reading':
        initialStatus === 'Reading' ? 'Not Read':
        'Read';
    console.log(this.status);
}

function addBookToLibrary(title, author, pages, readStatus) {
    const newBook = new Book(title, author, pages, readStatus);
    // add to library
    myLibrary.push(newBook);
}

addBookToLibrary('To Kill a Mockingbird', 'Harper Lee', 336, 'Read');
addBookToLibrary('1984', 'George Orwell', 328, 'Reading');
addBookToLibrary('The Alchemist', 'Paulo Coelho', 208, 'Reading');
addBookToLibrary('The Catcher in the Rye', 'J.D. Salinger', 277, 'Not Read');
console.log(myLibrary);

function createInfoTextNodes(book) {
    const infoTexts = [];
    for (let info in book) {
        if (!book.hasOwnProperty(info)) continue // work on book info only
        if (info === 'status' || info === 'id') continue;
        // for each info, create a span element to contain it and add class for each
        const infoText = document.createElement('span');
        infoText.classList.add(info);
        // populate each span with its corresponding info
        infoText.textContent = book[info];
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
function displayBooks(booksArray) {
    allBooks.textContent = '';
    for (let book of booksArray) {
        console.log(book.title);
        // create a new book node and other book elements
        const newBook = document.createElement('div');
        const newDelBtn = document.createElement('button');
        newDelBtn.id = 'del';
        newDelBtn.innerHTML = '&#x2718;';
        const bookInfo = document.createElement('div');
        // textnodes and containers
        const infos = createInfoTextNodes(book);
        const paragraphs = createInfoContainer(infos);
        const newReadBtn = document.createElement('button');
        newReadBtn.id = 'read-status';
        newReadBtn.textContent = book.status;
        console.log(paragraphs);
        // add appropriate classes to created elements
        newBook.classList.add('book');
        bookInfo.classList.add('info');
        newReadBtn.classList.add(assginStatusClass(book.status));

        // add elements to the DOM
        bookInfo.append(...paragraphs);
        newBook.append(newDelBtn, bookInfo, newReadBtn);
        // associate each book element with corresponding book object
        newBook.dataset.id = book.id;
        allBooks.appendChild(newBook);
        console.log(newBook);
        // console.log(titlePara, authorPara, pagesPara)
    }
}

function cleanWord(word) {
    // helper function to clean a word
    const firstLetter = word[0].toUpperCase();
        const otherLetters = word.slice(1).toLowerCase();
        return firstLetter+otherLetters;
}
function formatText(text) {
    /* assuming each text is single-space delimited,
    capitalize each word */
    const words = text.split(' ');
    const formattedWords = words.map(word => {
        if ((words.length == 1) && (word.includes('.'))) {
            return word.toUpperCase();
        }
        return cleanWord(word);
    })
    const cleanedText = formattedWords.join(' ');
    return cleanedText;
}

function removeBookFromLibrary(library, bookId) {
    for (let book of library) {
        if (bookId !== book.id) continue
        library.splice(library.indexOf(book), 1);
    }
}

showFormBtn.addEventListener('click', () => {
    formDialog.showModal();
})

closeFormBtn.addEventListener('click', () => {
    formDialog.close();
})

function handleBookRemoval(targetDelBtn) {
        const bookToRemove = targetDelBtn.parentElement; // book to remove
        const bookId = bookToRemove.dataset.id;
        allBooks.removeChild(bookToRemove); // remove book from display
        removeBookFromLibrary(myLibrary, bookId); // remove from library
}

function assginStatusClass(status) {
    return status == 'Read' ? 'read' :
           status == 'Not Read' ? 'not-read' :
           'reading'
}
function handleStatusToggle(statusBtn) {
    const bookId = statusBtn.parentElement.dataset.id;
        const bookObj = myLibrary.find(book => book.id === bookId);
        bookObj.toggleReadStatus() // change read atatus
        statusBtn.textContent = bookObj.status // update the display
        statusBtn.className = // these classes are used in css
                assginStatusClass(bookObj.status);
        console.log(bookObj);
}
displayBooks(myLibrary)

const sample = new Book('Harry Potter', 'J.K.K', 320, 'Read');

allBooks.addEventListener('click', (e) => {
    const target = e.target;
    if (target.id === 'del') {
        if (myLibrary.length === 1) {
            alert('Library Cannot be empty');
            return;
        }
        handleBookRemoval(target);
    }
    if (target.id === 'read-status') {
        handleStatusToggle(target);
    }
})

newBookForm.addEventListener('submit', (e) => {

    e.preventDefault();
    const newAddition = {}; // an empty object for a bew book
    for (let field of e.target) {
        if (field.type === 'submit') continue // ignore submit button
        if (field.tagName === 'INPUT') {
            // add each text info to 'newAddition'
            newAddition[field.id] = field.value;
            field.value = ''; // clear display
        }
        // for read status dropdown
         if (field.tagName === 'SELECT') {
            const fieldArr = Array.from(field);
            // get the selected read status
            const selectedStatus = fieldArr.find(option => option.selected)
            newAddition['status'] = selectedStatus.textContent; // update new book
            field[0].selected = true; // first option always selects by default
        }
    };
        const newBookInstance = new Book(
        newAddition.title, newAddition.author,
        newAddition.pages, newAddition.status
        );
    myLibrary.push(newBookInstance); // add new book to library
    displayBooks(myLibrary); // display library on the page
    // close dialog
    formDialog.close();
})


// console.log(createInfoContainer(createInfoTextNodes(sample)));
// console.log(createInfoContainer(createInfoTextNodes(sample)));
// displayBooks(myLibrary);
// console.log(createInfoTextNodes(sample));