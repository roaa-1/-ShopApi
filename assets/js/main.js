
const active =() =>{
const links = Array.from(document.querySelectorAll(" .nav-link "));
links.forEach((link)=>{
    link.addEventListener("click",(e)=>{
    links.forEach((otherLink)=>{
        e.preventDefault();
        otherLink.classList.remove("active");
    })
    e.target.classList.add("active");
    })
})
}
active();
let categories = [];

const getCategories = async () => {
const response = await axios.get('https://dummyjson.com/products/category-list');
if (response.status === 200) {
    categories = response.data;
    displayCategories(); 
}
};


const displayCategories = () => {
const list = document.querySelector('.nav');
const all = `
<li class="nav-item">
<a class="nav-link" data-category="all" href="#">All</a>
    </li>`;
const result = categories.map((category) => {
    return `
    <li class="nav-item">
        <a class="nav-link" data-category="${category}" href="#">${category}</a>
    </li>`;
}).join("");

list.innerHTML = all + result;

addCategoryClickEvents();

scrollBtn();

setTimeout(() => {
    active(); 
}, 1000);
};


const scrollBtn = () => {
const list = document.querySelector(".nav");
const leftArrow = document.querySelector(".leftArrow");
const rightArrow = document.querySelector(".rightArrow");

leftArrow?.addEventListener('click', () => {
list.scrollBy({ left: -200, behavior: 'smooth' });
});

rightArrow?.addEventListener('click', () => {
    list.scrollBy({ left: 200, behavior: 'smooth' });
});
};


getCategories();


const displayProducts = async () => {
    const response = await axios.get(`https://dummyjson.com/products?limit=12`);
    const result = response.data.products.map((product) => {
    return `
    <div class="col-md-4">
        <div class="card" style="width: 18rem;">
        <div class="card-img">
            <img src="${product.thumbnail}" class="card-img-top" alt="img">
        </div>
        <div class="card-body">
            <h5 class="card-title">${product.title}</h5>
            <div class="pro-info d-flex justify-content-between">
            <div class="rat">
            <span>Rating :</span>
            <span class="rating">${product.rating}⭐</span>
            </div>
            <span class="price">${product.price}$</span>
            </div>
            <div class="action">
            <a href="./details.html?id=${product.id}" class="btn btn-view">View</a>
            </div>
            <div class="btns">
            <button class="add-btn" aria-label="Add">
                <span class="plus">+</span>
            </button>
            </div>
        </div>
        </div>
    </div>`;
}).join("");

document.querySelector(".body-card .row").innerHTML = result;
};

displayProducts();


const displayProductsByCategory = async (category, page=1) => {
const limit = 12;
const skip = (page - 1) * limit;
const response = await axios.get(`https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`);
const totalCount = response.data.total;
const numberOfPages = Math.ceil(totalCount / limit);
const result = response.data.products.map((product) => {
    return `
    <div class="col-md-4">
        <div class="card" style="width: 18rem;">
        <div class="card-img">
            <img src="${product.thumbnail}" class="card-img-top" alt="img">
        </div>
        <div class="card-body">
            <h5 class="card-title">${product.title}</h5>
            <div class="pro-info d-flex justify-content-between">
            <div class="rat">
            <span>Rating :</span>
            <span class="rating">${product.rating}⭐</span>
            </div>
            <span class="price">${product.price}$</span>
            </div>
            <div class="action">
            <a href="./details.html?id=${product.id}" class="btn btn-view">View</a>
            </div>
            <div class="btns">
            <button class="add-btn" aria-label="Add">
                <span class="plus">+</span>
            </button>
            </div>
        </div>
        </div>
    </div>`;
}).join("");

document.querySelector(".body-card .row").innerHTML = result;
displayPagination(numberOfPages, page, category);

};

const displayPagination = (numberOfPages, page, category) => {
    let paginationLink = ``;

if (page > 1) {
    paginationLink += `
    <li class="page-item">
        <button class="page-link" onclick="displayProductsByCategory('${category}', ${page - 1})" aria-label="Previous">
        <span aria-hidden="true">&laquo;</span>
        </button>
    </li>`;
} else {
    paginationLink += `
    <li class="page-item">
        <button class="page-link" disabled aria-label="Previous">
        <span aria-hidden="true">&laquo;</span>
        </button>
    </li>`;
}

for (let i = 1; i <= numberOfPages; i++) {
    paginationLink += `
    <li class="page-item">
        <button class="page-link ${i == page ? "active" : ""}"
        onclick="displayProductsByCategory('${category}', ${i})">${i}</button>
    </li>`;
}

if (page < numberOfPages) {
    paginationLink += `
    <li class="page-item">
        <button class="page-link" onclick="displayProductsByCategory('${category}', ${page + 1})" aria-label="Next">
        <span aria-hidden="true">&raquo;</span>
        </button>
    </li>`;
} else {
    paginationLink += `
    <li class="page-item">
        <button class="page-link" disabled aria-label="Next">
        <span aria-hidden="true">&raquo;</span>
        </button>
    </li>`;
}

document.querySelector(".pagination").innerHTML = paginationLink;
};

const addCategoryClickEvents = () => {
const links = document.querySelectorAll(".nav-link");

links.forEach(link => {
    link.addEventListener("click", (e) => {
    e.preventDefault();

    const category = link.getAttribute("data-category");

    if (category === "all") {
        displayProducts(); 
    } else {
        displayProductsByCategory(category); 
    }
    });
});
};
const sortBy = () =>{
    const sortBy = document.querySelector(".btn-drop");
    const itemSort = document.querySelectorAll(".item-drop");   

    itemSort.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            sortBy.textContent = e.target.innerHTML.trim();
        })
    })
    const sortBody = document.querySelector(".body-card .row");
    const cards =Array.from( document.querySelectorAll(".card"));


}
sortBy ();