let boxfiles = document.querySelectorAll("#boxfile");

boxfiles.forEach(boxfile => {
    boxfile.addEventListener("click", () => {
        const link = boxfile.querySelector("a");
        if (link) {
            link.click();
        }
    });
});
