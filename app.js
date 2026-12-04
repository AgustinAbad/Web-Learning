const root = document.documentElement;
const changeTheme = document.getElementById("themeButton");
const savedTheme = root.getAttribute("data-theme");

console.log(savedTheme)

let nextTheme = savedTheme === "dark" ? "light" : "dark";

changeTheme.addEventListener("click",() => {
    root.setAttribute("data-theme", nextTheme);
    nextTheme = nextTheme === "dark" ? "light" : "dark";
})

const h1Name = document.getElementById("name");
const h1SecondName = document.getElementById("secondName");
const agus= ["A","g","u","s","t","i","n"];
const abad= ["A","b","a","d"];
agus.forEach((letra)=>{
    const span = document.createElement("span");
    span.classList.add("pSpecial")
    span.textContent = letra;
    h1Name.append(span)
})
abad.forEach((letra)=>{
    const span = document.createElement("span");
    span.classList.add("pSpecial")
    span.textContent = letra;
    h1SecondName.append(span)
})