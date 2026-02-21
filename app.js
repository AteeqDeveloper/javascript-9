
function changeText() {
  document.getElementById("text").innerText = "Hello DOM";
}


// --------------------------------------------------------

function updateText() {
  document.getElementById("para").innerText = "Text updated using DOM";
}

// -------------------------------------------------------

function showName() {
  let inputValue = document.getElementById("name").value;
  document.getElementById("result").innerText = inputValue;
}

// -------------------------------------------------

setTimeout(function() {
  document.getElementById("msg").innerText = "Welcome to JavaScript";
}, 2000);


// ----------------------------------------
function changeMessage() {
  document.getElementById("message").innerText = "Button Clicked";
}
