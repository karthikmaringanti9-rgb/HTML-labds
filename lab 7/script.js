// Sample book data
const books = [
  { title: "The Alchemist", author: "Paulo Coelho", price: "₹399" },
  { title: "Atomic Habits", author: "James Clear", price: "₹499" },
  { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: "₹299" },
  { title: "Wings of Fire", author: "A.P.J. Abdul Kalam", price: "₹350" },
  { title: "Ikigai", author: "Héctor García", price: "₹450" }
];

// Function to create a single book card
function createBookCard(book) {
  return `
    <div class="col-md-4 col-lg-3 mb-4">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h5 class="card-title">${book.title}</h5>
          <h6 class="card-subtitle mb-2 text-muted">${book.author}</h6>
          <p class="card-text fw-bold">${book.price}</p>
        </div>
      </div>
    </div>
  `;
}

// Insert all books into the page
function loadBooks() {
  const container = document.getElementById("book-list");
  let html = "";

  for (let i = 0; i < books.length; i++) {
    html += createBookCard(books[i]);
  }

  container.innerHTML = html;
}

loadBooks();

