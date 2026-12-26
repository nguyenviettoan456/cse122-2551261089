const menu = document.querySelector("#menu");
menu.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        if (menu.matches(":modal")) menu.querySelector(".btn-close").click();
    });
});

document.querySelectorAll(".card button").forEach(button => {
    button.addEventListener("click", () => {
        const detail = document.getElementById(button.getAttribute("aria-controls"));
        detail.hidden = !detail.hidden;
        button.setAttribute("aria-expanded", String(!detail.hidden));
        button.textContent = detail.hidden ? "Xem thêm" : "Thu gọn";
    });
});
