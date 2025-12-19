// app.js

const todaysMenu = {
  breakfast: ["Poha", "Tea", "Banana"],
  lunch: ["Dal", "Rice", "Paneer Curry", "Salad"],
  snacks: ["Samosa", "Tea"],
  dinner: ["Chapati", "Mix Veg", "Curd", "Sweet"]
};

function renderMenu(menu) {
  const container = document.getElementById("menuBox");
  container.innerHTML = `
    <div class="meal-card">
      <h3>🍳 Breakfast</h3>
      <ul>${menu.breakfast.map(item => `<li>${item}</li>`).join("")}</ul>
    </div>
    <div class="meal-card">
      <h3>🍛 Lunch</h3>
      <ul>${menu.lunch.map(item => `<li>${item}</li>`).join("")}</ul>
    </div>
    <div class="meal-card">
      <h3>☕ Snacks</h3>
      <ul>${menu.snacks.map(item => `<li>${item}</li>`).join("")}</ul>
    </div>
    <div class="meal-card">
      <h3>🍽️ Dinner</h3>
      <ul>${menu.dinner.map(item => `<li>${item}</li>`).join("")}</ul>
    </div>
  `;
}

function requestPermission() {
  if ("Notification" in window) {
    Notification.requestPermission().then(permission => {
      if (permission === "granted") {
        console.log("Notifications allowed!");
      }
    });
  }
}

function showNotification(title, items) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(title, {
      body: items.join(", "),
      icon: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
    });
  }
}

// Run once
renderMenu(todaysMenu);
requestPermission();

// Check every minute
setInterval(() => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();

  if (hours === 13 && minutes === 0) {
    showNotification("🍛 Lunch Menu", todaysMenu.lunch);
  }
  if (hours === 20 && minutes === 0) {
    showNotification("🍽️ Dinner Menu", todaysMenu.dinner);
  }
}, 60000);