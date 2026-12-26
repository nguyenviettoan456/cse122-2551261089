document.getElementById("md").addEventListener("show.bs.dialog", event => {
    const { title, info } = event.relatedTarget.dataset;
    document.getElementById("mdTitle").textContent = title;
    document.getElementById("mdBody").textContent = info;
});
