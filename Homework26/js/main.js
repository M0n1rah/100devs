//The user will enter a cocktail. Get a cocktail name, photo, and instructions and place them in the DOM

// document.querySelector("button").addEventListener("click", getDrink);

// function getDrink () {

//     let drink = document.querySelector("input").value;

//     fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(drink)}`)
//     .then(
//         res => res.json()
//     )
//     .then(
//         data => {
//             if (!data.drinks) {
//                 document.querySelector("h2").innerText = "No cocktail found";
//                 document.querySelector("img").src = "";
//                 document.querySelector("h3").innerText = "";
//                 return;
//             }
//             console.log(data.drinks[0]);
//             document.querySelector("h2").innerText = data.drinks[0].strDrink;
//             document.querySelector("img").src = data.drinks[0].strDrinkThumb;
//             document.querySelector("h3").innerText = data.drinks[0].strInstructions;
//         }
//     )
//     .catch(
//         err => {console.log(`error ${err}`)}
//     )
// }


//Book API Homework

document.querySelector("button").addEventListener("click", getBook);

function toSlug(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/['’]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function getBook () {

    let book = document.querySelector("input").value;
    let slug = toSlug(book);

    fetch(`https://openbookrank.com/api/v1/books/${slug}.json`)
    .then(res => {
            if (!res.ok) throw new Error("not found");
            return res.json();
        })
        .then(data => {
            console.log(data);
            document.querySelector("h2").innerText = data.title;
            document.querySelector("h3").innerText =
                `by ${data.author.name} (${data.year}) · Score: ${data.score.value}/10`;

            let img = document.querySelector("img");
            if (data.identifiers.isbn13) {
                img.src = `https://covers.openlibrary.org/b/isbn/${data.identifiers.isbn13}-L.jpg`;
                img.alt = `Cover of ${data.title}`;
            } else {
                img.src = "";
                img.alt = "";
            }
        })
        .catch(err => {
            console.log(`error ${err}`);
            document.querySelector("h2").innerText = "No book found";
            document.querySelector("h3").innerText = "";
            document.querySelector("img").src = "";
        });
}
