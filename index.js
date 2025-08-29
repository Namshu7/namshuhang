// Button click example
document.getElementById("btn").addEventListener("click", function() {
  document.getElementById("message").innerHTML = "Hello! You clicked the button.";
});

// Dark Mode Toggle
document.getElementById("darkModeBtn").addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
});

// Form Validation
document.getElementById("demoForm").addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("formMessage").innerHTML = 
    `✅ Thank you, ${document.getElementById("name").value}! Your form has been submitted.`;
  this.reset();
});

// --- Variables Example ---
let userName = "Namshu";       // variable storing text
let userAge = 20;              // variable storing a number

// --- Functions Example ---
function greet(name) {
  return `Hello, ${name}! Welcome to JavaScript demo.`;
}
console.log(greet(userName));

// --- Conditionals Example ---
if (userAge >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are a minor.");
}

// --- Loops Example ---
for (let i = 1; i <= 5; i++) {
  console.log("Loop count:", i);
}

// FETCH API EXAMPLE
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(response => response.json())
  .then(data => {
    console.log("Fetched Data:", data);
    // Display it inside the webpage
    const fetchDiv = document.createElement("div");
    fetchDiv.innerHTML = `<h4>Fetched Post:</h4>
      <p><strong>${data.title}</strong></p>
      <p>${data.body}</p>`;
    document.body.appendChild(fetchDiv);
  })
  .catch(err => console.error("Fetch error:", err));

// ...existing code...