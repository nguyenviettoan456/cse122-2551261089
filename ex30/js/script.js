const tasks = document.querySelector("#baiTap");
const title = document.querySelector("#ten");

function openTasks() {
    tasks.hidden = false;
    title.focus();
}

document.querySelector("#them").addEventListener("click", openTasks);
document.querySelector('a[href="#baiTap"]').addEventListener("click", openTasks);
document.querySelector("#frmBaiTap").addEventListener("submit", event => {
    event.preventDefault();
    if (!title.value.trim()) return;
    const item = document.createElement("li");
    item.className = "list-group-item";
    item.textContent = title.value.trim();
    document.querySelector("#danhSach").append(item);
    title.value = "";
    title.focus();
});
