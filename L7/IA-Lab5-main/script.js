// Cache the DOM
var button = document.getElementById("button")
var nume = document.getElementById("nume")
var prenume = document.getElementById("prenume")
var educatie = document.getElementById("educatie")
var asteptari = document.getElementById("asteptari")
var img = document.querySelector("img")
var body = document.querySelector("body")
var an = document.getElementById("anNastere")

// Add event listener
button.addEventListener("click", altaViata)
an.addEventListener("mouseover", displayAge)

const d = new Date()
var year = d.getFullYear()

// Define function
function displayAge() {
	an.innerHTML = year - an.innerHTML
}



function altaViata() {
	nume.innerHTML = "Software Engineer"
	prenume.innerHTML = "Google"

	educatie.innerHTML = "Experiente"
	asteptari.innerHTML = "<ul><li>Workshops</li><li>Internship</li></ul>"
	img.src = "images/modo.png"
	img.style.opacity = "90%"
	img.style.border = "5px solid black"
	body.style.background = "pink"
}