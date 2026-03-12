let categories = {};
let currentCategory = "necklaces";
let filtered = [];
let visible = 10;
const grid = document.getElementById("grid");
const productsCount = document.getElementById("productsCount");

async function loadProducts() {
    const response = await fetch("products.json");
    categories = await response.json();
    filtered = [...categories[currentCategory]];
    render();
}
loadProducts();

function render()
{
    grid.innerHTML = "";
    filtered.slice(0, visible).forEach(product => {
        grid.innerHTML += `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-name">${product.name}</div>
            <div class="product-description">${product.description}</div>
            <div class="price">${product.oldPrice ?
                `<span class="new-price">€${product.price}</span>
                <span class="old-price"><del>€${product.oldPrice}</del></span>` :
                `<span class="new-price">€${product.price}</span>`}</div>
            <div class="rating">
            ${[1, 2, 3, 4, 5].map(s => 
                `<span class="fa fa-star star ${s <= product.rating ? "checked" : ""}"></span>`
            ).join("")}
            </div>
            <button type="button" onclick="alert('Product added to cart')">Add to cart</button>
        </div>`
    });
    productsCount.innerText = `${Math.min(visible, filtered.length)} out of ${filtered.length} products displayed`;
    const loadMoreBttn = document.getElementById("loadMore");
    if(visible >= filtered.length)
    {
        loadMoreBttn.style.display = "none";
    }
    else
    {
        loadMoreBttn.style.display = "block";
    }
}

document.getElementById("loadMore").onclick = () => {
    visible += 10;
    render();
}

document.getElementById("sort").addEventListener("change", sortProducts);

function sortProducts()
{
    const value = document.getElementById("sort").value;
    if(value === "az")
    {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
    if(value === "za")
    {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
    }
    if(value === "lowHigh")
    {
        filtered.sort((a, b) => a.price - b.price);
    }
    if(value === "highLow")
    {
        filtered.sort((a, b) => b.price - a.price);
    }
    render();
}

document.querySelectorAll(".filter").forEach(checkBox => {
    checkBox.addEventListener("change", () => {
    const checked = [...document.querySelectorAll(".filter:checked")].map(checkbox => checkbox.value);
    if(checked.length === 0)
    {
        filtered = [...categories[currentCategory]];
    }
    else 
    {
        filtered = categories[currentCategory].filter(product => checked.includes(product.material))
    }
    visible = 10;
    render()
    })
})

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        document.querySelectorAll("nav a").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        currentCategory = link.dataset.category;
        filtered = [...categories[currentCategory]];
        visible = 10;
        document.getElementById("sort").value = "";
        updateCategoryText();
        render();
    })
})

function updateCategoryText()
{
    const title = document.querySelector(".category h2");
    const description = document.querySelector(".category p");
    switch(currentCategory)
    {
        case "necklaces": 
            title.innerText = "Necklaces";
            description.innerText = "Elegant necklaces perfect for every day or a special occasion, ranging from subtle chains to bold, eye-catching pendants.";
            break;
        case "bracelets": 
            title.innerText = "Bracelets";
            description.innerText = "Bracelets bring charm and personality to the wrist, perfect for layering or wearing solo.";
            break;
        case "rings":
            title.innerText = "Rings";
            description.innerText = "Elegant and versatile, rings add a touch of sophistication to any outfit, from delicate bands to statement pieces.";
            break;
        case "earrings":
            title.innerText = "Earrings";
            description.innerText = "Earrings highlight the face, offering styles from classic studs to dramatic, statement designs.";
            break;
    }
}