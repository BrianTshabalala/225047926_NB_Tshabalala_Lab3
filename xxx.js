//Q1
document.getElementById("Execute").onclick = function() {
  let text = document.getElementById("sentence").value;

  
  let words = text.trim().split(" ").filter(w => w.length > 0);


  let output = words.join(" ");
  document.getElementById("words").innerHTML = output;


  document.getElementById("sent-count").value = words.length;
};


//Q2

document.getElementById("add").onclick = function() {
  let text = document.getElementById("item").value.trim();
  if (text !== "") {
    let li = document.createElement("li");
    li.textContent = text;
    document.getElementById("list").appendChild(li);
  }
  document.getElementById("item").value = "";
};

document.getElementById("remove").onclick = function() {
  let text = document.getElementById("item").value.trim().toLowerCase();
  let items = document.querySelectorAll("#list li");
  for (let li of items) {
    if (li.textContent.toLowerCase() === text) {
      li.remove();
      break;
    }
  }
  document.getElementById("item").value = "";
};

