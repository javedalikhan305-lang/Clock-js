 const div = document.querySelector('div');

const colors = ["red", "blue" , "green", "orange", "purple", "pink","skyblue","brown","white","gold","silver","olive","teal","cyan"];
let index = 0;
setInterval(() =>{
let time = new Date();
div.textContent = time.toLocaleTimeString();

div.style.color = colors[index];
index = (index + 1) % colors.length;

},1000)
