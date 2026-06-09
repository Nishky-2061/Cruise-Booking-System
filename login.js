const API_BASE = "http://127.0.0.1:5000";

async function loginUser(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch(`${API_BASE}/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("user", username);
      window.location.href = "index.html";
    } else {
      document.getElementById("message").innerText = data.error;
    }
  } catch (err) {
    document.getElementById("message").innerText = "Error: " + err.message;
  }
}

async function registerUser(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("http://127.0.0.1:5000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (res.ok) {
      document.getElementById("message").innerText =
        "✅ Registered! Now login.";
    } else {
      document.getElementById("message").innerText = data.error;
    }
  } catch (err) {
    document.getElementById("message").innerText = err.message;
  }
}