
let search = document.getElementById("search");

let products = document.querySelectorAll(".product");


search.addEventListener("input", function () {

    let searchValue = search.value.toLowerCase();

    products.forEach(function (product) {

        let productName = product.querySelector("h3").innerText.toLowerCase();

        if (productName.includes(searchValue)) {
            product.style.display = "block";
        }
        else {
            product.style.display = "none";
        }

    });

});
