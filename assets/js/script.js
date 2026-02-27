document.addEventListener("input", function() {
    let qty = document.querySelectorAll(".qty");
    let price = document.querySelectorAll(".price");
    let total = document.querySelectorAll(".total");

    let grand = 0;

    for (let i = 0; i < qty.length; i++) {
        let q = qty[i].value || 0;
        let p = price[i].value || 0;
        let t = q * p;
        total[i].value = t;
        grand += t;
    }

    document.getElementById("grandTotal").innerText = grand;
    document.getElementById("grandTotalInput").value = grand;
});

function addRow() {
    let table = document.getElementById("itemTable").getElementsByTagName('tbody')[0];
    let row = table.rows[0].cloneNode(true);
    row.querySelectorAll("input").forEach(input => input.value = "");
    table.appendChild(row);
}