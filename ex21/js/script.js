// Đánh dấu liên kết trỏ đến mục đang mở.
function capNhatMenu() {
    document.querySelectorAll('a[href^="#"]').forEach(function (lienKet) {
        if (lienKet.hash === location.hash) {
            lienKet.setAttribute("aria-current", "location");
        } else {
            lienKet.removeAttribute("aria-current");
        }
    });
}

window.addEventListener("hashchange", capNhatMenu);
capNhatMenu();
