const Api = "https://dummyjson.com/products"
const shop = document.getElementById("beauty")

async function BeautyShop() {
    const response = await fetch(Api);
    const info = await response.json();

    console.log(info.products.slice(0, 6))
    try {
    
        shop.innerHTML = info.products.slice(0, 8).map((item) => {
            return`<div class="card">
            <img src="${item.thumbnail}"/>
            <button class="buycard">ADD TO CART</button>
            <p>${item.brand}</p>
            <h1>${item.category}</h1>
            <h3>${item.price}</h3>
            </div>`
            
        }).join('');
        
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}
BeautyShop()