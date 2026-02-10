/**
 * main.js - Product Locator Logic
 */


function calculateBudget() {
    const input = document.getElementById('budgetInput').value;
    const resultContainer = document.getElementById('resultContainer');
    const resultDisplay = document.getElementById('resultMessage');
    const savingsDisplay = document.getElementById('savingsMessage');

    if (input === "" || input <= 0) {
        resultContainer.style.display = "block";
        resultDisplay.innerHTML = "Please enter a valid amount.";
        resultDisplay.className = "text-danger";
    } else {
        const budget = parseFloat(input);

        const discountAmount = budget * 0.20; 
        const finalPrice = budget - discountAmount; 

        resultContainer.style.display = "block";
        resultDisplay.innerHTML = "₱" + finalPrice.toLocaleString();
        resultDisplay.className = "text-success fw-bold";

        savingsDisplay.innerHTML = `<small>You saved ₱${discountAmount.toLocaleString()} with our 20% off promo!</small>`;
    }
}


function generateStoreData(brand) {
    const storeArea = document.getElementById('dynamicStoreArea');

    const database = {
        'Acer': {
            store: "Gigahertz",
            loc: "SM Megamall Cyberzone",
            promo: "Free Gaming Chair bundle!",
            img: "https://cdn.uc.assets.prezly.com/830e20ba-ef9b-4207-9205-d241713bccd2/-/format/auto/Helios_Neo14_SP01_transparent.png"
        },
        'Asus': {
            store: "Complink",
            loc: "Glorietta 2, Makati",
            promo: "15% off ROG Accessories",
            img: "https://dlcdnwebimgs.asus.com/gain/2d0b2c9e-ca55-4868-aa64-e739d0d5d973/"
        },
        'Lenovo': {
            store: "PC Express",
            loc: "Market! Market! BGC",
            promo: "Extra 1-year Warranty",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-LwYfTsGEC1kkIkYHKtgiYIFOwxVFr0D4bw&s"
        },
        'Apple': {
            store: "Beyond the Box",
            loc: "Uptown Mall, Taguig",
            promo: "Education Discount: Save ₱6,000",
            img: "https://www.apple.com/v/macbook-air/x/images/meta/macbook_air_mx__ez5y0k5yy7au_og.png"
        }
    };

    const item = database[brand];


    storeArea.innerHTML = `
        <div class="dynamic-card bg-white text-dark shadow rounded overflow-hidden">
            <div class="p-3 text-center bg-light">
                <img src="${item.img}" alt="${brand}" style="max-height: 200px; width: auto; max-width: 100%;">
            </div>
            <div class="p-4">
                <h6 class="text-primary text-uppercase small fw-bold">Official Store</h6>
                <h3 class="fw-bold">${item.store}</h3>
                <p class="text-muted mb-3"><i class="bi bi-geo-alt"></i> ${item.loc}</p>
                <div class="p-2 border-start border-primary border-4 bg-light rounded">
                    <strong>Deal:</strong> ${item.promo}
                </div>
                <button class="btn btn-dark btn-sm mt-4" onclick="location.reload()">Reset</button>
            </div>
        </div>
    `;
    
    console.log("Loading " + brand + " details...");
}