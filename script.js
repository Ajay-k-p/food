var foodItems = [
      { name: "Pizza", img: "pizza.jpg", price: 200 },
      { name: "Burger", img: "burger.jpg", price: 150 },
      { name: "Pasta", img: "pastha.jpg", price: 180 },
      { name: "Biryani", img: "biriyani.jpg", price: 250 },
      { name: "Noodles", img: "noodles.jpg", price: 130 },
      { name: "Ice Cream", img: "icecream.jpg", price: 100 },
      { name: "Coffee", img: "coffe.jpg", price: 80 },
      { name: "Gee Rice", img: "geerise.jpg", price: 160 },
      { name: "Soup", img: "soup.jpg", price: 120 },
      { name: "Salad", img: "salad.jpg", price: 90 }
    ];

    var selectedList = {}; // { name: quantity }
    var total = 0;

    function loadFoodItems() {
      var container = document.getElementById("foodContainer");
      for (var i = 0; i < foodItems.length; i++) {
        var item = foodItems[i];
        var div = document.createElement("div");
        div.className = "food-item";
        div.innerHTML =
          "<img src='" + item.img + "' alt='" + item.name + "' />" +
          "<h4>" + item.name + "</h4>" +
          "<p>₹" + item.price + "</p>" +
          "<button onclick=\"addItem('" + item.name + "', " + item.price + ")\">+</button> " +
          "<button onclick=\"removeItem('" + item.name + "', " + item.price + ")\">−</button>";
        container.appendChild(div);
      }
    }

    function addItem(name, price) {
      if (selectedList[name]) {
        selectedList[name]++;
      } else {
        selectedList[name] = 1;
      }
      total += price;
      updateSelectedItems();
    }

    function removeItem(name, price) {
      if (selectedList[name]) {
        selectedList[name]--;
        total -= price;

        if (selectedList[name] <= 0) {
          delete selectedList[name];
        }
        updateSelectedItems();
      }
    }

    function updateSelectedItems() {
      var result = "";
      for (var item in selectedList) {
        result += item + " x " + selectedList[item] + "\n";
      }
      document.getElementById("selectedItems").value = result;
      document.getElementById("totalAmount").innerHTML = "Total: ₹" + total;
    }

    function doneOrder() {
      if (Object.keys(selectedList).length === 0) {
        alert("Please add at least one item.");
      } else {
        alert("Order placed! Total: ₹" + total);
        window.location.href = "hotel1.html";
      }
    }

    window.onload = loadFoodItems;
    window.addEventListener('scroll', revealSections);
    window.addEventListener('load', revealSections);