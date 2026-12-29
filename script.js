var canteenName="Campus Canteen";
let cart=[];
const menuItems=[
    {id:1,name:"Biryani",price:100},
    {id:2,name:"Chicken Biryani",price:150},
    {id:3,name:"Egg Rice",price:70},
    {id:4,name:"Veg Fried Rice",price:60},
    {id:5,name:"Chicken Fried Rice",price:70},
    {id:6,name:"Veg Noodles",price:50},
    {id:7,name:"Chicken Noodles",price:60},
    {id:8,name:"Veg Manchurian",price:80},
    {id:9,name:"Chicken Manchurian",price:90},
    {id:10,name:"Dosa",price:40},
    {id:11,name:"Masala Dosa",price:50},
    {id:12,name:"Idli",price:30},
    {id:13,name:"Vada",price:20},
    {id:14,name:"Water Bottle",price:20},
    {id:15,name:"Cold Drink",price:30},
    {id:16,name:"Ice Cream",price:40},
    {id:17,name:"Chips",price:20},
    {id:18,name:"cool cake",price:40},
    {id:19,name:"Egg Roll",price:20},
    {id:20,name:"Samosa",price:20}
];
document.addEventListener("DOMContentLoaded",function(){
    startTypewriter();
    startParticles();
});
function startTypewriter(){
const textElement=document.getElementById("typewriterText");
if(textElement&&typeof Typewriter!=="undefined"){
new Typewriter(textElement,{
    loop:true,
    delay:55,
    deleteSpeed:30
})
    .typeString("Order Your Favourite Food!")
    .pauseFor(1400)
    .deleteAll()
    .typeString("Fresh Food, Happy Campus!")
    .pauseFor(1400)
    .deleteAll()
    .typeString("Quick and Easy Online Ordering!")
    .pauseFor(1400)
    .deleteAll()
    .start();
}
else if(textElement){
textElement.textContent="Order Your Favourite Food!";
}
}
function startParticles(){
if(typeof particlesJS==="undefined")return;
particlesJS("particles-js",{
    particles:{
    number:{
    value:150,
    density:{
    enable:true,
    value_area:800
}
},
    color:{value:"#520ef3"},
    shape:{type:"circle"},
    opacity:{
    value:0.455,
    random:true
    },
    size:{
        value:20,
        random:true
    },
    line_linked:{
        enable:true,
        distance:0,
        color:"#ed0bf5",
        opacity:0.35,
        width:1
},
    move:{
    enable:true,
    speed:2,
    direction:"none",
    random:false,
    straight:false,
    out_mode:"out"
}
},
    interactivity:{
    detect_on:"canvas",
    events:{
    onhover:{
    enable:true,
    mode:"grab"
    },
    onclick:{
    enable:true,
    mode:"push"
    },
    resize:true
    },
    modes:{
    grab:{
    distance:140,
    line_linked:{opacity:0.7}
    },
    push:{particles_nb:3}
    }
    },
    retina_detect:true
});
}
function orderNow(){
    document.getElementById("welcomeMsg").innerText=
    "Welcome to "+canteenName+
    "! Hello! Scroll down and order your favourite food.";
    document.getElementById("menu").scrollIntoView({
    behavior:"smooth"
});
showMenu();
}
    function showVariables(){
    var studentName="Thabitha";
    let department="CSE";
    const year="E-2";
    document.getElementById("variableOutput").innerText=
    "Var: "+studentName+
    "\nLet: "+department+
    "\nConst: "+year;
}
    function showScope(){
    var a="Function Scope";
    if(true){
    let b="Block Scope";
    const c="Constant Block Scope";
    document.getElementById("variableOutput").innerText=
    a+"\n"+b+"\n"+c;
}
}
function TotalBill(){
    let price=Number(document.getElementById("Price").value);
    let quantity=Number(document.getElementById("Quantity").value);
    if(price<=0||quantity<=0||
    !Number.isFinite(price)||!Number.isFinite(quantity)){
    document.getElementById("billOutput").innerText=
    "Please enter a valid price and quantity.";
    return;
}
let total=price*quantity;
    document.getElementById("billOutput").innerText=
    "Total Bill = ₹"+total;
    }
    function click(){
    document.getElementById("eventOutput").innerText=
    "You clicked the button!";
    }
    function mouseover(){
    document.getElementById("eventOutput").innerText=
    "Mouse is over the button!";
    }
    function mouseout(){
    document.getElementById("eventOutput").innerText=
    "Mouse moved out of the button!";
    }
    function EventsTriggers(){
    let section=document.getElementById("triggers");
    section.style.backgroundColor="#f0abfc";
    document.getElementById("triggerOutput").innerText=
    "Event triggered successfully!";
    }
    function alertBox(){
    alert("Welcome to "+canteenName);
    }
    function confirmBox(){
    let result=confirm("Do you want to continue?");
    document.getElementById("popupOutput").innerText=
    result?"You selected OK!":"You selected Cancel!";
    }
    function promptBox(){
    let student=prompt("Enter your name:");
    if(student!==null&&student.trim()!==""){
    document.getElementById("popupOutput").innerText=
    "Welcome "+student+"!";
    }else{
    document.getElementById("popupOutput").innerText=
    "No name entered.";
    }
    }
    function showMenu(){
    let output=document.getElementById("menuOutput");
    output.innerHTML="<h2>Available Food Items</h2>";
    menuItems.forEach(function(item){
    output.innerHTML+=`
    <div class="food-item">
    <h3>${item.name}</h3>
    <p>Price: ₹${item.price}</p>
    <button type="button" onclick="addToCart(${item.id})">
    Add to Cart
    </button>
    </div>
    `;
    });
if(typeof VanillaTilt!=="undefined"){
VanillaTilt.init(
document.querySelectorAll("#menuOutput .food-item"),
{
    max:13,
    speed:390,
    glare:true,
    "max-glare":0.3
}
);
}
}
function addToCart(id){
let item=menuItems.find(function(food){
    return food.id===id;
});
if(item){
    cart.push(item);
    alert(item.name+" added to cart!");
}
}
function showCart(){
let output=document.getElementById("cartOutput");
    if(cart.length===0){
    output.innerHTML="<h2>Your cart is empty!</h2>";
return;
}
let total=0;
    output.innerHTML="<h2>Your Shopping Cart</h2>";
    cart.forEach(function(item,index){
    total+=item.price;
    output.innerHTML+=`
    <div class="food-item">
    <p>${item.name} - ₹${item.price}</p>
    <button type="button" onclick="removeItem(${index})">
    Remove
</button>
</div>
`;
});
output.innerHTML+=`
<h3>Total Amount: ₹${total}</h3>
<button type="button" onclick="placeOrder()">Place Order</button>
`;
}
function removeItem(index){
    cart.splice(index,1);
    showCart();
    }
function placeOrder(){
    if(cart.length===0){
    alert("Your cart is empty!");
    return;
    }
let total=cart.reduce(function(sum,item){
    return sum+item.price;
    },0);
    alert("Order placed successfully!\nYour Total Bill: ₹"+total);
    cart=[];
    showCart();
}
