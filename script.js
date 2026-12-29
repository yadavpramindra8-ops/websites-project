document.addEventListener("DOMContentLoaded", function () {

  // Select Add to Cart button
  const addToCartBtn = document.querySelector(".buy-btn");

  addToCartBtn.addEventListener("click", function () {

    // Create overlay
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.backgroundColor = "rgba(0,0,0,0.6)";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.zIndex = "1000";

    // Create popup box
    const popup = document.createElement("div");
    popup.style.backgroundColor = "#fff";
    popup.style.padding = "30px";
    popup.style.borderRadius = "10px";
    popup.style.textAlign = "center";
    popup.style.width = "300px";
    popup.style.boxShadow = "0 10px 25px rgba(0,0,0,0.3)";

    // Popup content
    popup.innerHTML = `
      <h2>Add to Cart</h2>
      <p> Successfully Added to Cart!</p>
      <button id="okBtn">OK</button>
    `;

    // Button styling
    const okButtonStyle = `
      margin-top: 15px;
      padding: 10px 20px;
      background-color: #28a745;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    `;

    popup.querySelector("#okBtn").style.cssText = okButtonStyle;

    // Append popup
    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    // OK button removes popup
    popup.querySelector("#okBtn").addEventListener("click", function () {
      document.body.removeChild(overlay);
    });

  });

});
