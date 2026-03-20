// Welcome message
window.onload = function () {
    alert("Welcome to BCA Time Table 📅");
};

// Highlight clicked subject
document.querySelectorAll("td").forEach(cell => {
    cell.addEventListener("click", function () {
        this.style.backgroundColor = "#ffeaa7";
    });
});

// Highlight current day
const today = new Date().getDay(); 
// 0=Sunday, 1=Monday...

const rows = document.querySelectorAll("table tr");

if (today > 0 && today < 7) {
    rows[today].style.backgroundColor = "#81ecec";
}