let buttonsElement = document.querySelector("#buttons")
let html = document.querySelector("html")
let input = document.querySelector("input")
let select = document.querySelector("select")
let h1 = document.querySelector("h1")

const daisyThemes = [
    "light",
    "dark",
    "cupcake",
    "bumblebee",
    "emerald",
    "corporate",
    "synthwave",
    "retro",
    "cyberpunk",
    "valentine",
    "halloween",
    "garden",
    "forest",
    "aqua",
    "lofi",
    "pastel",
    "fantasy",
    "wireframe",
    "black",
    "luxury",
    "dracula",
    "cmyk",
    "autumn",
    "business",
    "acid",
    "lemonade",
    "night",
    "coffee",
    "winter",
    "dim",
    "nord",
    "sunset",
    "caramellate",
    "abyss",
    "silk"
];

function thems() {
    daisyThemes.forEach((item) => {
        let button = document.createElement("button")
        let option = document.createElement("option")

        button.className = "btn btn-primary flex-1 min-w-[240px]"
        button.innerHTML = item;
        option.value = item;
        option.innerHTML = item;

        buttonsElement.append(button)
        select.append(option)

        button.addEventListener("click", (event) => {
            html.setAttribute("data-theme", event.target.innerHTML);
            h1.innerHTML = event.target.innerHTML;
        })
        input.addEventListener("input", (event) => {
            html.setAttribute("data-theme", event.target.value)
        })
        select.addEventListener("change", (event) => {
            html.setAttribute("data-theme", event.target.value)
        })
    })
}
thems()
