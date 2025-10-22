var allProducsts = document.querySelectorAll("#itemName")

var div1 = document.querySelector("#content")

var btn = document.querySelector("#btn")

var div2 = document.querySelector("#totalPrice")

var showPrice = document.querySelector("#showPrice")

var totalPrice = 0


allProducsts.forEach(function (item) {
    item.onclick = function () {

        totalPrice += +(item.getAttribute("price"))
       
        div1.innerHTML += item.textContent

        if ( div1.innerHTML != ""){
            showPrice.style.display = "block"
        }
        
    }
})


btn.onclick = function(){
    div2.innerHTML = totalPrice
}