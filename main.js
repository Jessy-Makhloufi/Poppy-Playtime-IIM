function tabSwitch(tabName1,tabName2,animationName,activeButton) {
    let tab1 = document.getElementById(tabName1);
    let tab2 = document.getElementById(tabName2);
    tab1.style.display = "block";
    tab2.style.display = "none";
    document.querySelectorAll(".tabs button").forEach(button => button.removeAttribute("aria-current"));
    activeButton.setAttribute("aria-current", "page");
    tab1.style.animation = "none";
    void tab1.offsetWidth;
    tab1.style.animation = `${animationName} 400ms ease-out`;
}

document.addEventListener("animationend", event => {
    if (event.animationName === "spin" && event.target instanceof HTMLImageElement) {
        event.target.style.animation = "none";
    }
});
