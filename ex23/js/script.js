// Giữ chú thích nếu trình duyệt không đọc được tệp ảnh.
document.querySelectorAll(".oAnh img").forEach(function (anh) {
    function hienChuThich() {
        anh.hidden = true;
        anh.closest("figure").classList.add("loiAnh");
    }

    anh.addEventListener("error", hienChuThich);
    if (anh.complete && !anh.naturalWidth) {
        hienChuThich();
    }
});
