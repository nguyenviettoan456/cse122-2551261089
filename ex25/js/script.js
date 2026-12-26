const menu = document.querySelector("#menu");
menu.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        if (menu.matches(":modal")) menu.querySelector(".btn-close").click();
    });
});
