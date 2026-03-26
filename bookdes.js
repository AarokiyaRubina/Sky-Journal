let select = document.querySelector(".intext")
function selectone() {
    let option = document.querySelector(".intext")
    option.style.display = option.style.display === 'block' ? 'none' : 'block';
}

let can = document.querySelector(".intext")
function cancel() {
    let remov = document.querySelector(".intext");
    remov.style.display = "none";
}
let del = document.querySelector(".Author")
function delect() {
    let det = document.querySelector(".Author");
    det.style.display = "none"

}
// let ad=document.querySelector("#input")
// function add(){
//    document.querySelector("#input").innerHTML=(ad.value)
//    document.querySelector(".Author").innerHTML=(ad.value)

// }
//select process

let container = document.getElementById("over")
var addind = document.getElementById("popmethod")
var booktitle = document.getElementById("input")
var Author = document.getElementById("input1")
var describe = document.getElementById("text")

addind.addEventListener("click", function(event){
    event.preventDefault()
    let creat = document.createElement("div")
    creat.setAttribute("class", "content")
    creat.innerHTML = `<h2  id="title" >${booktitle.value}</h2> 
    <h3 id="authorname">${Author.value}</h3> 
    <p  id="para">${describe.value}</p>
     <button onclick='delect(event)'>Delete <i class='fa-solid fa-trash-can'></i></button> `
    container.append(creat)

})
function delect(event){
    event.target.parentElement.remove()
}