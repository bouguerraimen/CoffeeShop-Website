const menu = document.getElementById("menu");
const nav = document.querySelector("nav");
const themeBtn = document.getElementById("switch");
const msg = document.getElementById("welcome-msg");

menu.addEventListener("click", () => {
    nav.classList.toggle("open");
});

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});

const h = new Date().getHours();

if (h <= 10) {
    msg.textContent = "Good morning !";
} else if (h < 17) {
    msg.textContent = "Good afternoon !";
} else {
    msg.textContent = "Good evening !";
}
const tab = [
    { name: "Classic Cappucino", price: "4DT", image: "images/classic cappucino.png" },
    { name: "Caramel Macchiato", price: "4DT", image: "images/caramel macchiato.png" },
    { name: "Matcha Latte",      price: "4DT", image: "images/matcha latte.png" },
    { name: "Espresso",          price: "4DT", image: "images/espresso.png" },
    { name: "Americano",         price: "3DT", image: "images/americano.png" },
    { name: "Iced Latte",        price: "8DT", image: "images/iced latte.png" },
    { name: "Turkish Coffee",    price: "6DT", image: "images/turkish coffee.png" },
    { name: "Turkish Tea",       price: "6DT", image: "images/turkish tea.png" }
];

const menuCards = document.getElementById('menu-cards');
const parPage = 4;
const nbPages = Math.ceil(tab.length / parPage);
let page = 0;

function afficher(){
    menuCards.innerHTML = '';        
    const debut = page * parPage;

    tab.slice(debut, debut + parPage).forEach(item => {
        const card = document.createElement('div');
        card.classList.add('menu-card');
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.price}</p>
        `;
        menuCards.appendChild(card);
    });
}

document.getElementById('next').addEventListener('click', () => {
    page = (page + 1) % nbPages;
    afficher();
});

document.getElementById('prev').addEventListener('click', () => {
    page = (page - 1 + nbPages) % nbPages;
    afficher();
});

afficher();