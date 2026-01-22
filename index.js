const libraryURL = "https://striveschool-api.herokuapp.com/books";

const getBooks = function () {
  fetch(libraryURL)
    .then((response) => {
      console.log("response", response);
      if (response.ok) {
        return response.json();
      } else {
        throw new Error("Errore nella response");
      }
    })
    .then((arrayOfBooks) => {
      console.log("arrayOfBooks", arrayOfBooks);

      const booksList = document.getElementById("books-list");
      for (let i = 0; i < arrayOfBooks.length; i++) {
        booksList.innerHTML += `
       
           <div class="col col-12 col-md-4 col-xl-2">
           <div class="card" h-100">
            <img src="${arrayOfBooks[i].img}" class="card-img-top" alt="..." />
            <div class="card-body">
              <h5 class="card-title">${arrayOfBooks[i].title}</h5>
              <p class="card-text">${arrayOfBooks[i].price} €</p>
              <a href="#" class="btn btn-danger" onclick="skipMe(event)">Scarta</a>
            </div>
           </div>
          </div>
        `;
      }
    })

    .catch((error) => {
      console.log("error", error);
    });
};

getBooks();

const skipMe = (event) => {
  event.target.closest(".col").remove();
};
