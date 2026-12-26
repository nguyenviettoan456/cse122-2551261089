// Minh họa chuyển trạng thái phân trang trên bảng mẫu 5 sinh viên.
const links = [...document.querySelectorAll(".page-link")];
const last = links.length - 2;
let current = 1;

links.forEach((link, index) => {
    link.addEventListener("click", event => {
        event.preventDefault();
        const next = index === 0 ? current - 1 : index > last ? current + 1 : index;
        if (next < 1 || next > last) return;
        current = next;
        links.forEach((item, i) => {
            const disabled = (i === 0 && current === 1) || (i > last && current === last);
            item.parentElement.classList.toggle("disabled", disabled);
            item.parentElement.classList.toggle("active", i === current);
            item.tabIndex = disabled ? -1 : 0;
            item.setAttribute("aria-disabled", String(disabled));
            if (i === current) item.setAttribute("aria-current", "page");
            else item.removeAttribute("aria-current");
        });
    });
});
