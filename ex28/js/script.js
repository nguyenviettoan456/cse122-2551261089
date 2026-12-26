// Tôn trọng tùy chọn giảm chuyển động của người dùng trước khi Bootstrap khởi tạo.
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.getElementById("trinh").dataset.bsAutoplay = "false";
}
