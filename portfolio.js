const hambuger = document.querySelector(".hamburger")
const navigator = document.querySelector("nav")
const body = document.querySelector("body")

function showNav(){
    navigator.style.display = "block"
    hambuger.style.display = "none"
    navigator.style.position = "absolute"
    navigator.style.top = "0"
    navigator.style.right = "0"

    while(body.style.minWidth > "768px"){
        hambuger.remove();
    }
}

function hideNav(){
    navigator.style.display = "none"
    hambuger.style.display = "block"
}
