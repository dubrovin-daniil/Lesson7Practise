// 1
const tableEx1 = document.querySelector(".table-ex1");
tableEx1.addEventListener("mouseover", (event) => {
    if(event.target !== tableEx1) {
        event.target.style.backgroundColor = "orange";
    }
});

tableEx1.addEventListener("mouseout", (event) => {
    const td = event.target.closest("td");
    const th = event.target.closest("th");
    if (td) {
        td.style.backgroundColor = "";
    }
    if (th) {
        th.style.backgroundColor = "";
    }
});

// 2
const divEx2 = document.querySelector(".ex2");
divEx2.addEventListener("contextmenu", (event) => {
    event.preventDefault();
});
divEx2.addEventListener("selectstart", (event) => {
    event.preventDefault();
});

// 3
let likesCount = 0;

const likeBtn = document.querySelector(".likeBtn");
likeBtn.addEventListener("click", (event) => {
    likeBtn.textContent = `Like ${++likesCount}`;
});

// 4
const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".buttons button");
for (const button of buttons) {
    button.addEventListener("click", () => {
        if (display.textContent === "0") {
            display.textContent = "";
        }

        const value = button.textContent;
        if (value === "=") {
            display.textContent = eval(display.textContent);
        } 
        else {
            display.textContent += value;
        }
    });
}

// 5
const menuItems = document.querySelectorAll(".menu li");
for (const item of menuItems) {
    item.addEventListener("click", () => {
        const submenu = item.querySelector(".submenu");
        submenu.style.display = submenu.style.display === "block" ? "none" : "block";
    });
}

// 6
const scrollBtn = document.querySelector(".btnScrollTop")

window.addEventListener("scroll", (event) => {
    if (window.scrollY > 100) {
        scrollBtn.style.display = "block";
    } 
    else {
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", (event) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
}); 