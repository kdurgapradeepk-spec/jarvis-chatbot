const API_KEY = "AIzaSyAoxUPRSKRc6rBl-EI3i0I5yHN4Fs9DpVQ";

const chatbox = document.getElementById("chatbox");
const input = document.getElementById("userInput");

function addMessage(text, className){

const msg = document.createElement("div");

msg.className = "message " + className;

msg.innerText = text;

chatbox.appendChild(msg);

chatbox.scrollTop = chatbox.scrollHeight;

}

async function sendMessage(){

const text = input.value.trim();

if(text === "") return;

addMessage(text,"user");

input.value = "";

addMessage("Jarvis ✨ is thinking...","bot");

try{

const response = await fetch(
`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
contents:[
{
parts:[
{ text:text }
]
}
]
})
}
);

const data = await response.json();

const reply = data.candidates[0].content.parts[0].text;

chatbox.lastChild.remove();

addMessage(reply,"bot");

}
catch(error){

chatbox.lastChild.remove();

addMessage("Jarvis ✨ encountered an error.","bot");

}

}

input.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){
sendMessage();
}

});