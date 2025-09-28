const clickMeBtn = document.querySelector("#clickMe");
const headText = document.querySelector("#minText");
clickMeBtn.addEventListener("click", 
    function bytaText() {
        headText.textContent = "Goodbye World";
    }
);