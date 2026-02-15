let menu=[
    {
        name: "Pasta",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT8zOHHsZsrw-8zZ4MeMkoOsl9a9nIUtvbiqguotjinBAsexiJNQA1f4hcOg&s",
        description:"A silky blend of al dente pasta tossed in our signature garlic-infused cream sauce, finished with Parmesan and a touch of fresh herbs. Rich, comforting, and full of flavor — a customer favorite",
        price:"25"
},
    {
        name: "Beef",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0WFCfUQKaNkZ5S1-HpAHpmnTlZ0gaqbRQZsrJLNI4OfCysym7RAT37nYkkg&s",
        description:"A silky blend of al dente pasta tossed in our signature garlic-infused cream sauce, finished with Parmesan and a touch of fresh herbs. Rich, comforting, and full of flavor — a customer favorite",
        price:"30"
    },
    {
        name: "Octopus",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWpJH5bDQGuMrHjjo13JKJzWcxK9g5yLMDC8Kx0P6TujbIL3P81GCH_zNA7Q&s",
        description:"A silky blend of al dente pasta tossed in our signature garlic-infused cream sauce, finished with Parmesan and a touch of fresh herbs. Rich, comforting, and full of flavor — a customer favorite",
        price:"35"
    },
    {
        name: "Salmon",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIuZF8KHFH-bFKKjGe4EyZY6hvGPB-85bufD8dfbWRmi8QADFdbeOSjQkm8Tc&s",
        description:"A silky blend of al dente pasta tossed in our signature garlic-infused cream sauce, finished with Parmesan and a touch of fresh herbs. Rich, comforting, and full of flavor — a customer favorite",
        price:"40"
    }
]
let total=0;
let order=[];
menu.forEach(function(item){
    let box=document.createElement("div");
    box.className="box";
    box.innerHTML=`

    <img src="${item.img}" alt="${item.name}" >
    <p>${item.name}</p>
    <p>$${item.price}</p>
    <button class="add">Add to Order</button>
    `;
    document.getElementById("menuItems").appendChild(box);
    box.addEventListener("click",()=>{
        window.location.href=`${item.name.toLowerCase()}.html`;
});



const button=box.querySelector(".add");
const orderStatus=document.getElementById("orderStatus");

button.addEventListener("click",()=>{
    event.stopPropagation();
    total+=Number(item.price);
    order.push(item);
  
    let orderText="added items:\n";
    order.forEach(product=>{
    orderText+=`${product.name} - $${product.price}\n`;
});
    orderText+=`  Total: $${total}`;
    orderStatus.innerText=orderText;
});

button.addEventListener("mouseover",()=>{
    button.style.backgroundColor="darkgrey";
});
button.addEventListener("mouseout",()=>{
    button.style.backgroundColor="white";
});
});



