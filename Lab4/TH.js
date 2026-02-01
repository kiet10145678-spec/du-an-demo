let count = 0;

function increaseCount() {
    count+=2;
    document.getElementById("number").textContent = count;
}

function decreaseCount() {
    count-=2;
    document.getElementById("number").textContent = count;
}