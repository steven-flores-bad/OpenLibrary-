// script.js
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const bookResults = document.getElementById('bookResults');
    const loadingIndicator = document.getElementById('loadingIndicator');
    const noResults = document.getElementById('noResults');

    // Function to search books using OpenLibrary API
    async function searchBooks(query) {
        if (!query.trim()) return;

        // Show loading indicator
        loadingIndicator.classList.remove('d-none');
        bookResults.innerHTML = '';
        noResults.classList.add('d-none');

        try {
            const response = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=12`);
            const data = await response.json();

            if (data.docs && data.docs.length > 0) {
                displayBooks(data.docs);
            } else {
                // Show no results message
                noResults.classList.remove('d-none');
            }
        } catch (error) {
            console.error('Error fetching books:', error);
            noResults.textContent = 'Error al cargar los libros. Por favor, inténtalo de nuevo.';
            noResults.classList.remove('d-none');
        } finally {
            // Hide loading indicator
            loadingIndicator.classList.add('d-none');
        }
    }

    // Function to display books in Bootstrap cards
    function displayBooks(books) {
        bookResults.innerHTML = '';

        books.forEach(book => {
            const colDiv = document.createElement('div');
            colDiv.className = 'col-md-4';

            // Get book information
            const title = book.title || 'Título no disponible';
            const author = book.author_name && book.author_name.length > 0 ? book.author_name[0] : 'Autor no disponible';
            const year = book.first_publish_year || 'Año no disponible';

            // Create card element
            const card = document.createElement('div');
            card.className = 'card h-100 book-card';

            // Add book cover or placeholder
            const cardImgContainer = document.createElement('div');
            cardImgContainer.className = 'card-img-container';

            const coverId = book.cover_i;
            if (coverId) {
                cardImgContainer.innerHTML = `<img src="https://covers.openlibrary.org/b/id/${coverId}-M.jpg" alt="Portada de ${title}" class="card-img-top">`;
            } else {
                cardImgContainer.innerHTML = `<div class="placeholder-img text-center p-3"><span class="text-muted">No hay imagen disponible</span></div>`;
            }

            // Add card body
            const cardBody = document.createElement('div');
            cardBody.className = 'card-body d-flex flex-column';

            const cardTitle = document.createElement('h5');
            cardTitle.className = 'card-title';
            cardTitle.textContent = title;

            const cardAuthor = document.createElement('p');
            cardAuthor.className = 'card-text author-info';
            cardAuthor.textContent = `Autor: ${author}`;

            const cardYear = document.createElement('p');
            cardYear.className = 'card-text year-info';
            cardYear.textContent = `Año: ${year}`;

            const moreInfoBtn = document.createElement('a');
            moreInfoBtn.href = `https://openlibrary.org${book.key}`;
            moreInfoBtn.target = '_blank';
            moreInfoBtn.className = 'btn btn-outline-primary mt-auto';
            moreInfoBtn.textContent = 'Más información';

            // Combine elements
            cardBody.appendChild(cardTitle);
            cardBody.appendChild(cardAuthor);
            cardBody.appendChild(cardYear);
            cardBody.appendChild(moreInfoBtn);

            card.appendChild(cardImgContainer);
            card.appendChild(cardBody);

            colDiv.appendChild(card);
            bookResults.appendChild(colDiv);
        });
    }

    // Event listener for search button
    searchButton.addEventListener('click', function() {
        const query = searchInput.value;
        searchBooks(query);
    });

    // Event listener for Enter key in search input
    searchInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            const query = searchInput.value;
            searchBooks(query);
        }
    });

    // Load some initial books from various categories
    searchBooks('bestsellers');
});