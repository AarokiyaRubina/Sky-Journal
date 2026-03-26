let ad = document.querySelector("#input")
let listone = document.querySelector("#list")

function add(){

    let container = document.createElement("li")
    container.innerHTML = ad.value + " <button onclick='delect(event)'>Delete <i class='fa-solid fa-trash-can'></i></button>"

    listone.append(container)

}

function delect(event){
    event.target.parentElement.remove()
}