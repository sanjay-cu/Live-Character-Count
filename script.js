const text = document.getElementById("text");
const count = document.getElementById("count");
const max = 150;

text.addEventListener("input", () => {
    const length = text.value.length;
    count.textContent = length;

    if (length > 130) {
        count.parentElement.classList.add("warning");
    } else {
        count.parentElement.classList.remove("warning");
    }
});
