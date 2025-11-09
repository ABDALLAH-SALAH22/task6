const products = [
{ name: "Laptop", category: "Electronics", price: 25000, inStock: true, rating: 4.7 },
{ name: "Smartphone", category: "Electronics", price: 15000, inStock: false, rating: 4.2 },
{ name: "Smart Watch", category: "Electronics", price: 900, inStock: true, rating: 4.5 },
{ name: "Headphones", category: "Electronics", price: 800, inStock: true, rating: 3.9 },
{ name: "T-shirt", category: "Clothing", price: 350, inStock: true, rating: 4.1 },
{ name: "Sneakers", category: "Clothing", price: 900, inStock: false, rating: 4.6 },
{ name: "Jacket", category: "Clothing", price: 1200, inStock: true, rating: 4.8 },
{ name: "Backpack", category: "Accessories", price: 500, inStock: true, rating: 4.3 },
{ name: "Sunglasses", category: "Accessories", price: 700, inStock: false, rating: 3.7 },
];

// المنتجات المتوفرة فقط
const productinstock = products.filter((product) => product.inStock )
// المنتجات اللي سعرها أقل من 1000 جنيه
const productprice = products.filter((product) => product.price <1000)
// المنتجات ذات التقييم العالي (rating >= 4.5)
const productrating = products.filter((product)=> product.rating >= 4.5)
// المنتجات من نوع "Electronics" فقط وسعرها أقل من 5000 ومتوفرة
const productcategory = products.filter((product) =>
product.category ==="Electronics" &&
product.price <5000 &&
product.inStock )

function expectedoutput(filtername, filteproducts){
console.log(filtername);

for(const product of filteproducts){
    console.log(`name: ${product.name} - price:${product.price} EGP - RATING:${product.rating}`)
}


}

expectedoutput("🔹المنتجات المتوفره" , productinstock)
expectedoutput("🔹المنتجات الارخص من 1000", productprice )
expectedoutput("🔹المنتجات ذات التقيم العالي", productrating)
expectedoutput("🔹الكترونيات اقل من 5000", productcategory)