async function uploadPDF(){

const fileInput = document.getElementById("pdfFile")
const progressBar = document.getElementById("uploadProgress")
const progressText = document.getElementById("progressText")

const formData = new FormData()
formData.append("file", fileInput.files[0])

const xhr = new XMLHttpRequest()

xhr.open("POST","/upload",true)

xhr.upload.onprogress = function(event){

if(event.lengthComputable){

const percent = Math.round((event.loaded / event.total) * 100)

progressBar.value = percent
progressText.innerText = percent + "%"

}

}

xhr.onload = function(){

if(xhr.status === 200){

progressText.innerText = "Upload Complete"
alert("PDF Uploaded Successfully")

}

}

xhr.send(formData)

}



async function askQuestion(){

const input = document.getElementById("questionInput")
const question = input.value

const chatBox = document.getElementById("chatBox")

chatBox.innerHTML += `<div class="message user"><b>You:</b> ${question}</div>`

input.value = ""

const response = await fetch("/ask",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({question:question})

})

const data = await response.json()

chatBox.innerHTML += `<div class="message bot"><b>Assistant:</b> ${data.answer}</div>`

chatBox.scrollTop = chatBox.scrollHeight

}