const nutDoiCheDo = document.getElementById("nutDoiCheDo");
const trangThai = document.getElementById("trangThai");

function datCheDo(cheDoToi) {

    document.body.classList.toggle("toi", cheDoToi);
    document.body.classList.toggle("sang", !cheDoToi);

  