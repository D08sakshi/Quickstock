const API_URL = "http://localhost:5000/api/billing";

/* ======================
   SESSION CHECK
====================== */
if (localStorage.getItem("loggedIn") !== "true") {
  alert("Session expired. Please login again.");
  window.location.href = "login.html";
}

/* ======================
   ADD ITEM ROW
====================== */
function addItem() {
  const div = document.createElement("div");
  div.classList.add("item-row");

  div.innerHTML = `
    <input type="text" class="pname" placeholder="Product name">
    <input type="number" class="qty" placeholder="Qty">
  `;

  document.getElementById("items").appendChild(div);
}

/* ======================
   GENERATE BILL
====================== */
async function generateBill() {
  const customerName = localStorage.getItem("username");

  if (!customerName) {
    alert("Session expired. Please login again.");
    return;
  }

  const items = [];

  document.querySelectorAll(".item-row").forEach(row => {
    const pname = row.querySelector(".pname").value.trim();
    const qty = Number(row.querySelector(".qty").value);

    if (pname && qty > 0) {
      items.push({
        productName: pname,
        quantity: qty
      });
    }
  });

  if (items.length === 0) {
    alert("Please add at least one valid item");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customerName, items })
    });

    const data = await res.json();
    alert(data.message);
    loadBills();

  } catch (err) {
    console.error(err);
    alert("Server error. Is backend running?");
  }
}

/* ======================
   LOAD BILL HISTORY
====================== */
async function loadBills() {
  const customerName = localStorage.getItem("username");
  if (!customerName) return;

  try {
    const res = await fetch(
      `${API_URL}?customerName=${customerName}`
    );

    const bills = await res.json();
    const container = document.getElementById("billList");
    container.innerHTML = "";

    bills.forEach(bill => {
      let itemsHTML = "";

      bill.items.forEach(item => {
        itemsHTML += `
          <li>
            ${item.productName} : ${item.quantity}
            X ₹${item.price} = ₹${item.total}
          </li>
        `;
      });

      container.innerHTML += `
        <li class="bill-card">
          <strong>Customer:</strong> ${bill.customerName}<br>
          <strong>Items:</strong>
          <ul>${itemsHTML}</ul>
          <strong>Total:</strong> ₹${bill.grandTotal}
        </li>
      `;
    });

  } catch (err) {
    console.error(err);
  }
}

window.onload = loadBills;
