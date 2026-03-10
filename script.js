function calculateTotal() {
    // Pizza
    let pizzaSize = parseFloat(document.getElementById("pizzaSize").value) || 0;
    let pizzaQty = parseInt(document.getElementById("pizzaQuantity").value);
    if (isNaN(pizzaQty) || pizzaQty < 0) pizzaQty = 0;
    let pizzaTotal = pizzaSize * pizzaQty;
  
    // Pasta
    let pastaPrice = parseFloat(document.getElementById("pastaFlavor").value) || 0;
    let pastaQty = parseInt(document.getElementById("pastaQuantity").value);
    if (isNaN(pastaQty) || pastaQty < 0) pastaQty = 0;
    let pastaTotal = pastaPrice * pastaQty;
  
    // Drinks
    let drinkPrice = parseFloat(document.getElementById("drinkFlavor").value) || 0;
    let drinkQty = parseInt(document.getElementById("drinkQuantity").value);
    if (isNaN(drinkQty) || drinkQty < 0) drinkQty = 0;
    let drinkTotal = drinkPrice * drinkQty;
  
    let total = pizzaTotal + pastaTotal + drinkTotal;
    document.getElementById("total").innerText = "Total: ₱" + total.toFixed(2);
  
    calculateChange();
  }
  
  function calculateChange() {
    let tendered = parseFloat(document.getElementById("tendered").value) || 0;
    let total = parseFloat(document.getElementById("total").innerText.split("₱")[1]) || 0;
    let change = tendered - total;
    document.getElementById("change").innerText = "Change: ₱" + change.toFixed(2);
  }

  