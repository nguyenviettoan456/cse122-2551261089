const form = document.getElementById("frmClb");
const result = document.getElementById("ketQua");

function clearResult() {
    result.classList.add("d-none");
    result.textContent = "";
}

form.addEventListener("reset", clearResult);
form.addEventListener("input", clearResult);
form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.checkValidity()) return;
    const { hoTen, maSv, lop, kn } = Object.fromEntries(new FormData(form));
    result.textContent = `Đăng ký thành công: ${hoTen.trim()} (${maSv.trim()} - ${lop}) | Kỹ năng: ${kn}`;
    result.classList.remove("d-none");
});
