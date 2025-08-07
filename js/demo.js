confirm url =  "http://127.0.0.1:5500/data/demo.json";
fetch(url).then(rs=>rs.json())
.then(rs=>(var sp_name =document.getElementById("sp_name");
sp_name.innerText = sp.name;

var sp_price = document.getElementById("sp_price");
sp_price.innerText = sp.price;

var sp_qty = document.getElementById("sp_qty");
sp_qty.innerText = sp.qty;
var sp_img = document.getElementById("sp_img");
sp_img.src = sp.thumbail;)
)

var sp = {
    name: "túi séc",
    price: 125,
    qty: 5,
    thumbail: "img/518383750_739226695473981_4307905862353412885_n.jpg"
}



var sp_name =document.getElementById("sp_name");
sp_name.innerText = sp.name;

var sp_price = document.getElementById("sp_price");
sp_price.innerText = sp.price;

var sp_qty = document.getElementById("sp_qty");
sp_qty.innerText = sp.qty;
var sp_img = document.getElementById("sp_img");
sp_img.src = sp.thumbail;


