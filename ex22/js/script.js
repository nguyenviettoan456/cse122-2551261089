const nutDoiCheDo = document.getElementById("nutDoiCheDo");
const trangThai = document.getElementById("trangThai");

function datCheDo(cheDoToi) {

    document.body.classList.toggle("toi", cheDoToi);
    document.body.classList.toggle("sang", !cheDoToi);

    nutDoiCheDo.setAttribute(
        "aria-checked",
        String(cheDoToi)
    );

    trangThai.textContent = cheDoToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
}

nutDoiCheDo.addEventListener("click", function () {
    const dangToi = document.body.classList.contains("toi");

    datCheDo(!dangToi);
});

