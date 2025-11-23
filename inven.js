// Place at top of inven.js
const userEmail = sessionStorage.getItem('loggedIn');
if (!userEmail) {
  window.location.href = "login.html"; // redirect if not logged in
}

// Then fetch inventory for this userEmail
let gadgets = JSON.parse(localStorage.getItem('inv_' + userEmail) || '[]');

// Later, when adding/editing/deleting gadgets, always save to 'inv_' + userEmail
function saveGadgets() {
  localStorage.setItem('inv_' + userEmail, JSON.stringify(gadgets));
}
const logout =document.getElementById('logout');
 gadgets = [
    {
        image: "https://img.tatacliq.com/images/i7/658Wx734H/MP000000008348453_658Wx734H_202012061448001.jpeg",
        name: "Apple Watch Series 6",
        brand: "Apple",
        stock: 10,
        price: 399.99
    },
    {
        image: "data:image/jpeg;base64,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",
        name: "AirPods Pro",
        brand: "Apple",
        stock: 3,
        price: 199.99
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8kZDJpgE4tVYCcr96t-AtJKuWPzXQnDpHnA&s",
        name: "Galaxy Buds 2",
        brand: "Samsung",
        stock: 0,
        price: 129.99
    },
    {
        image: "data:image/jpeg;base64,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",
        name: "iPhone X",
        brand: "Apple",
        stock: 7,
        price: 599.9
    }
];

function renderGadgets(filter = "") {
    const tbody = document.getElementById("gadget-list");
    tbody.innerHTML = "";
    let filteredGadgets = gadgets.filter(g => 
        g.name.toLowerCase().includes(filter.toLowerCase()) || 
        g.brand.toLowerCase().includes(filter.toLowerCase())
    );
    filteredGadgets.forEach((gadget, i) => {
        let status;
        if (gadget.stock > 5) status = `<span class="status-instock">In Stock</span>`;
        else if (gadget.stock > 0) status = `<span class="status-low">Low</span>`;
        else status = `<span class="status-out">Out</span>`;
        tbody.innerHTML += `
            <tr>
                <td>${i+1}</td>
                <td><img src="${gadget.image}" alt="${gadget.name}"></td>
                <td>${gadget.name}</td>
                <td>${gadget.brand}</td>
                <td>${gadget.stock}</td>
                <td>₹${gadget.price.toFixed(2)}</td>
                <td>${status}</td>
                <td><button onclick="deleteGadget(${i})">Delete</button></td>
            </tr>
        `;
    });
}

function openForm() {
    document.getElementById("addGadgetModal").style.display = "flex";
}

function closeForm() {
    document.getElementById("addGadgetModal").style.display = "none";
    document.getElementById("gadgetForm").reset();
}

function addGadget(e) {
    e.preventDefault();
    let name = document.getElementById("gadgetName").value;
    let brand = document.getElementById("gadgetBrand").value;
    let stock = parseInt(document.getElementById("gadgetStock").value || 0);
    let price = parseFloat(document.getElementById("gadgetPrice").value || 0);
    let image = document.getElementById("gadgetImage").value;
    gadgets.push({ name, brand, stock, price, image });
    renderGadgets();
    closeForm();
}

function deleteGadget(index) {
    if (confirm("Delete this gadget from inventory?")) {
        gadgets.splice(index, 1);
        renderGadgets();
    }
}

function searchGadgets() {
    let q = document.getElementById("search").value;
    renderGadgets(q);
}

window.onclick = function(event) {
    if (event.target === document.getElementById("addGadgetModal")) {
        closeForm();
    }
};

window.onload = function() {
    renderGadgets();
};
logout.addEventListener("click",()=>{
    window.location.href = "login.html"; 
});
