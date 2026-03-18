 let slides = document.querySelectorAll(".slide");
    let dots = document.querySelectorAll(".dot");
    let index = 0;

    function showSlide() {
      slides.forEach((slide) => slide.classList.remove("active"));
      dots.forEach((dot) => dot.classList.remove("active"));
      index++;
      if (index === slides.length) index = 0;
      slides[index].classList.add("active");
      dots[index].classList.add("active");
    }
    setInterval(showSlide, 4000);

    function goMenu() {
      document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    }

    function goTable() {
      document.getElementById("table").scrollIntoView({ behavior: "smooth" });
    }

    const menuData = [
      { id: 1, name: "Margherita Pizza", price: 14.99, cat: "pizza", img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=400", desc: "Fresh mozzarella, San Marzano tomatoes, and basil." },
      { id: 2, name: "Truffle Mushroom Pizza", price: 18.99, cat: "pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400", desc: "Wild mushrooms, truffle oil, and fontina cheese." },
      { id: 4, name: "Spicy Pepperoni Pizza", price: 16.99, cat: "pizza", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=400", desc: "Hand-stretched dough topped with spicy pepperoni and chili flakes." },
      { id: 20, name: "BBQ Chicken Pizza", price: 17.49, cat: "pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400", desc: "Grilled chicken, red onions, and tangy BBQ base." },
      { id: 27, name: "Garden Veggie Pizza", price: 14.49, cat: "pizza", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400", desc: "Bell peppers, onions, olives, and spinach." },

      { id: 3, name: "Classic Smash Burger", price: 13.99, cat: "burger", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400", desc: "Double patty with melted cheddar and house sauce." },
      { id: 5, name: "BBQ Bacon Burger", price: 15.99, cat: "burger", img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=400", desc: "Crispy bacon, onion rings, and smoky BBQ sauce." },
      { id: 12, name: "Beyond Meat Burger", price: 15.49, cat: "burger", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=400", desc: "Plant-based patty with vegan mayo and lettuce." },
      { id: 24, name: "Buffalo Blue Burger", price: 14.99, cat: "burger", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400", desc: "Buffalo sauce, blue cheese crumbles, and celery slaw." },
      { id: 28, name: "Breakfast Burger", price: 16.99, cat: "burger", img: "https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?q=80&w=400", desc: "Beef patty topped with a fried egg and hashbrown." },

      { id: 13, name: "Garden Pesto Pasta", price: 14.99, cat: "pasta", img: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=400", desc: "Penne tossed in basil pesto with sun-dried tomatoes." },
      { id: 23, name: "Lobster Ravioli", price: 20.99, cat: "pasta", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=400", desc: "Handmade ravioli in a vodka cream sauce." },
      { id: 30, name: "Lasagna Classico", price: 18.99, cat: "pasta", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=400", desc: "Layered pasta with beef, ricotta, and marinara." },

      { id: 6, name: "Quinoa Power Salad", price: 12.99, cat: "salad", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400", desc: "Kale, quinoa, avocado, and lemon-tahini dressing." },
      { id: 9, name: "Caesar Salad", price: 11.99, cat: "salad", img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=400", desc: "Romaine lettuce, croutons, and aged parmesan." },
      { id: 16, name: "Greek Salad", price: 12.49, cat: "salad", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=400", desc: "Cucumbers, tomatoes, olives, and premium feta cheese." },
      { id: 32, name: "Caprese Salad", price: 10.99, cat: "salad", img: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?q=80&w=400", desc: "Bocconcini, tomatoes, and balsamic glaze." },
      { id: 33, name: "Southwest Chicken Salad", price: 13.99, cat: "salad", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400", desc: "Black beans, corn, grilled chicken, and lime dressing." },

      { id: 11, name: "Garlic Parmesan Wings", price: 12.49, cat: "appetizer", img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=400", desc: "Crispy wings tossed in garlic butter and herbs." },
      { id: 14, name: "Crispy Calamari", price: 13.99, cat: "appetizer", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=400", desc: "Lightly breaded squid served with spicy marinara." },
      { id: 18, name: "Loaded Nachos", price: 11.99, cat: "appetizer", img: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?q=80&w=400", desc: "Cheese sauce, jalapeños, guacamole, and sour cream." },
      { id: 34, name: "Stuffed Mushrooms", price: 10.49, cat: "appetizer", img: "https://img.freepik.com/free-photo/homemade-baked-stuffed-champignon-mushrooms-with-fresh-dill-cheese_114579-8219.jpg?semt=ais_hybrid&w=740&q=80", desc: "Cheese and herb-filled mushroom caps." },
      { id: 35, name: "Bruschetta", price: 9.49, cat: "appetizer", img: "https://images.unsplash.com/photo-1572656631137-7935297eff55?q=80&w=400", desc: "Toasted baguette with tomato, basil, and garlic." },

      { id: 21, name: "Steak Frites", price: 24.99, cat: "main", img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=400", desc: "8oz Sirloin served with truffle fries and garlic butter." },
      { id: 36, name: "Grilled Salmon", price: 21.49, cat: "main", img: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?q=80&w=400", desc: "Atlantic salmon with asparagus and lemon rice." },
      { id: 38, name: "Roast Chicken", price: 18.49, cat: "main", img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?q=80&w=400", desc: "Half chicken roasted with rosemary and root vegetables." },
      { id: 39, name: "Lamb Chops", price: 26.99, cat: "main", img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400", desc: "Herb-crusted lamb with mashed potatoes." },

      { id: 40, name: "Truffle Fries", price: 7.99, cat: "side", img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=400", desc: "Hand-cut fries with truffle oil and parmesan." },
      { id: 42, name: "Garlic Bread", price: 5.99, cat: "side", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOIJ_uD5FFzgY6O_ZC_jc3jWCtcjDSzMhueQ&s", desc: "Buttery toasted bread with fresh minced garlic." },

      { id: 43, name: "Eggs Benedict", price: 14.49, cat: "breakfast", img: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?q=80&w=400", desc: "Poached eggs and ham on an English muffin with hollandaise." },
      { id: 44, name: "Belgian Waffles", price: 12.99, cat: "breakfast", img: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?q=80&w=400", desc: "Fluffy waffles with strawberries and maple syrup." },
      { id: 45, name: "Avocado Toast", price: 11.49, cat: "breakfast", img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=400", desc: "Sourdough topped with smashed avocado and chili flakes." },

      { id: 7, name: "Chocolate Lava Cake", price: 9.99, cat: "dessert", img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=400", desc: "Warm dark chocolate cake with vanilla gelato." },
      { id: 15, name: "Classic Tiramisu", price: 8.99, cat: "dessert", img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=400", desc: "Coffee-soaked ladyfingers with mascarpone cream." },
      { id: 19, name: "New York Cheesecake", price: 9.49, cat: "dessert", img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400", desc: "Creamy cheesecake with a graham cracker crust." },
      { id: 25, name: "Apple Crumble", price: 8.49, cat: "dessert", img: "https://images.unsplash.com/photo-1562440499-64c9a111f713?q=80&w=400", desc: "Cinnamon apples topped with a buttery oat crumble." },
      { id: 46, name: "Creme Brulee", price: 9.99, cat: "dessert", img: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?q=80&w=400", desc: "Rich custard base with a hard caramel top." },
      { id: 47, name: "Red Velvet Cake", price: 8.99, cat: "dessert", img: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=400", desc: "Soft cake with cream cheese frosting." },

      { id: 48, name: "Fresh Lemonade", price: 4.49, cat: "drink", img: "https://img.freepik.com/premium-photo/natural-lemonade-with-mint-fresh-fruit-wooden-table_158023-2888.jpg?semt=ais_hybrid&w=740&q=80", desc: "Hand-squeezed lemons with a hint of mint." },
      { id: 49, name: "Iced Caramel Macchiato", price: 5.49, cat: "drink", img: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=400", desc: "Espresso with cold milk and sweet caramel drizzle." }
    ];

    let cart = {};
    let currentStep = 1;
    let paymentMethod = "card";
    let chatbotInitialized = false;
    let pageRating = 0;
    const deliveryFee = 2;

    function displayMenu(data) {
      const grid = document.getElementById("menuGrid");
      grid.innerHTML = data.map(item => `
        <div class="menu-card">
          <img src="${item.img}" class="card-img" alt="${item.name}">
          <div class="card-content">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            <div class="card-footer">
              <span class="item-price">$${item.price.toFixed(2)}</span>
              <button class="add-btn" id="btn-${item.id}" onclick="addToCart(${item.id})">+ Add to Cart</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    function toggleCart() {
      document.getElementById("cartSidebar").classList.toggle("open");
    }

    function addToCart(id, qty = 1) {
      const item = menuData.find(i => i.id === id);
      if (!item) return;

      qty = parseInt(qty, 10);
      if (isNaN(qty) || qty < 1) qty = 1;

      if (cart[id]) {
        cart[id].qty += qty;
      } else {
        cart[id] = { ...item, qty: qty };
      }

      updateCartUI();

      const btn = document.getElementById(`btn-${id}`);
      if (btn) {
        btn.innerText = "Added ✓";
        btn.classList.add("added-state");
        btn.disabled = true;

        setTimeout(() => {
          btn.innerText = "+ Add to Cart";
          btn.classList.remove("added-state");
          btn.disabled = false;
        }, 1200);
      }
    }

    function updateQty(id, delta) {
      cart[id].qty += delta;
      if (cart[id].qty <= 0) delete cart[id];
      updateCartUI();
    }

    function updateCartUI() {
      const list = document.getElementById("cart-items-list");
      const totalDisp = document.getElementById("cart-total-price");
      const countDisp = document.getElementById("cart-count");
      const checkoutBtn = document.getElementById("checkout-btn");

      let itemsHtml = "";
      let grandTotal = 0;
      let totalItems = 0;

      if (Object.keys(cart).length === 0) {
        itemsHtml = `
          <div class="empty-cart-view">
            <div class="empty-icon">👜</div>
            <h3>Your cart is empty</h3>
            <p>Browse our menu and add something delicious.</p>
          </div>
        `;
        checkoutBtn.disabled = true;
      } else {
        for (const id in cart) {
          const item = cart[id];
          itemsHtml += `
            <li style="display:flex; align-items:center; padding:15px 0; border-bottom:1px solid #eee;">
              <img src="${item.img}" style="width:50px; height:50px; object-fit:cover; border-radius:5px; margin-right:15px;">
              <div style="flex-grow:1;">
                <div style="font-weight:bold">${item.name}</div>
                <div style="font-size:12px; color:#888">$${item.price.toFixed(2)} each</div>
                <div style="display:flex; align-items:center; gap:10px; margin-top:5px;">
                  <button onclick="updateQty(${id}, -1)" style="width:25px; border-radius:50%; border:1px solid #ccc; background:white; cursor:pointer;">-</button>
                  <span>${item.qty}</span>
                  <button onclick="updateQty(${id}, 1)" style="width:25px; border-radius:50%; border:1px solid #ccc; background:white; cursor:pointer;">+</button>
                </div>
              </div>
              <div style="font-weight:bold; width:60px; text-align:right">$${(item.price * item.qty).toFixed(2)}</div>
            </li>
          `;
          grandTotal += item.price * item.qty;
          totalItems += item.qty;
        }
        checkoutBtn.disabled = false;
      }

      list.innerHTML = itemsHtml;
      totalDisp.innerText = grandTotal.toFixed(2);
      countDisp.innerText = totalItems;
    }

    function clearCart() {
      cart = {};
      updateCartUI();
    }

    function filterMenu() {
      const query = document.getElementById("searchBar").value.toLowerCase();
      const activeBtn = document.querySelector(".filter-btn.active");
      const activeCat = activeBtn ? activeBtn.textContent.trim().toLowerCase() : "all";

      const catMap = {
        "pizza":"pizza",
        "burger":"burger",
        "pasta":"pasta",
        "appetizers":"appetizer",
        "sea food":"main",
        "side":"side",
        "break fast":"breakfast",
        "beverages":"drink",
        "salad":"salad",
        "dessert":"dessert",
        "all":"all"
      };

      let filtered = menuData.filter(item => item.name.toLowerCase().includes(query));

      if (catMap[activeCat] && catMap[activeCat] !== "all") {
        filtered = filtered.filter(item => item.cat === catMap[activeCat]);
      }

      displayMenu(filtered);
    }

    function filterCategory(cat, btn) {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const query = document.getElementById("searchBar").value.toLowerCase();
      let filtered = cat === "all" ? menuData : menuData.filter(item => item.cat === cat);
      if (query) filtered = filtered.filter(item => item.name.toLowerCase().includes(query));
      displayMenu(filtered);
    }

    document.getElementById("reservationForm").addEventListener("submit", function(e) {
      e.preventDefault();
      const name = document.getElementById("resName").value;
      document.getElementById("reservationForm").style.display = "none";
      document.getElementById("resLoading").style.display = "flex";

      setTimeout(() => {
        document.getElementById("resLoading").style.display = "none";
        document.getElementById("resSuccess").style.display = "flex";
        document.getElementById("successMessage").innerText = `Thank you, ${name}. Your table is secured!`;
      }, 1500);
    });

    function resetForm() {
      document.getElementById("resSuccess").style.display = "none";
      document.getElementById("resLoading").style.display = "none";
      document.getElementById("reservationForm").style.display = "block";
      document.getElementById("reservationForm").reset();
    }

    function initReviewStars() {
      const stars = document.querySelectorAll("#page-star-rating span");
      stars.forEach((star, index) => {
        star.onclick = function() {
          pageRating = index + 1;
          stars.forEach((s, i) => {
            if (i < pageRating) {
              s.innerHTML = "★";
              s.style.color = "#ff7b00";
            } else {
              s.innerHTML = "☆";
              s.style.color = "#ddd";
            }
          });
        };
      });
    }

    initReviewStars();

    document.getElementById("pageReviewForm").addEventListener("submit", function(e) {
      e.preventDefault();

      if (pageRating === 0) {
        alert("Please select rating ⭐");
        return;
      }

      alert("✅ Thank you! Your review submitted");
      this.reset();

      document.querySelectorAll("#page-star-rating span").forEach(s => {
        s.innerHTML = "☆";
        s.style.color = "#ddd";
      });

      pageRating = 0;
    });

    function openCheckoutModal() {
      if (Object.keys(cart).length === 0) {
        alert("Your cart is empty.");
        return;
      }
      document.getElementById("checkoutOverlay").classList.add("show");
      document.getElementById("cartSidebar").classList.remove("open");
      resetCheckout();
      renderSummaryItems();
    }

    function closeCheckoutModal() {
      document.getElementById("checkoutOverlay").classList.remove("show");
    }

    function resetCheckout() {
      currentStep = 1;
      paymentMethod = "card";

      document.getElementById("checkoutMain").classList.remove("hidden");
      document.getElementById("confirmation").classList.add("hidden");

      document.querySelectorAll(".form-step").forEach((step, i) => {
        step.classList.remove("active");
        if (i === 0) step.classList.add("active");
      });

      const stepItems = document.querySelectorAll(".step-item");
      stepItems.forEach((item, index) => {
        item.classList.remove("active", "completed");
        item.querySelector(".step-circle").innerHTML = index + 1;
      });
      stepItems[0].classList.add("active");

      document.querySelectorAll(".payment-option").forEach(opt => opt.classList.remove("selected"));
      document.querySelector(".payment-option").classList.add("selected");
    }

    function validateStep(step) {
      let isValid = true;
      const inputs = document.querySelectorAll(`#step${step} input[required]`);

      inputs.forEach(input => {
        input.classList.remove("border-red");

        if (!input.value.trim()) {
          input.classList.add("border-red");
          isValid = false;
        }

        if (input.id === "email" && input.value.trim()) {
          const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!re.test(input.value.trim())) {
            input.classList.add("border-red");
            isValid = false;
          }
        }

        if (input.id === "phone" && input.value.trim()) {
          const phoneRe = /^[0-9]{10}$/;
          if (!phoneRe.test(input.value.trim())) {
            input.classList.add("border-red");
            isValid = false;
          }
        }

        if (input.id === "pincode" && input.value.trim()) {
          const pinRe = /^[0-9]{6}$/;
          if (!pinRe.test(input.value.trim())) {
            input.classList.add("border-red");
            isValid = false;
          }
        }
      });

      return isValid;
    }

    function nextStep(step) {
      if (!validateStep(step)) return;

      document.getElementById(`step${step}`).classList.remove("active");
      currentStep = step + 1;
      document.getElementById(`step${currentStep}`).classList.add("active");

      const stepItems = document.querySelectorAll(".step-item");
      stepItems[step - 1].classList.remove("active");
      stepItems[step - 1].classList.add("completed");
      stepItems[step - 1].querySelector(".step-circle").innerHTML = "✓";

      stepItems[currentStep - 1].classList.add("active");

      if (currentStep === 4) {
        renderSummaryItems();
        updateSummary();
      }
    }

    function prevStep(step) {
      document.getElementById(`step${step}`).classList.remove("active");
      currentStep = step - 1;
      document.getElementById(`step${currentStep}`).classList.add("active");

      const stepItems = document.querySelectorAll(".step-item");
      stepItems[step - 1].classList.remove("active");
      stepItems[currentStep - 1].classList.remove("completed");
      stepItems[currentStep - 1].classList.add("active");
      stepItems[currentStep - 1].querySelector(".step-circle").innerHTML = currentStep;
    }

    function selectPayment(method, el) {
      paymentMethod = method;
      document.querySelectorAll(".payment-option").forEach(opt => opt.classList.remove("selected"));
      el.classList.add("selected");
    }

    function renderSummaryItems() {
      const summaryBox = document.getElementById("summaryItems");
      let html = "";
      let subtotal = 0;

      for (const id in cart) {
        const item = cart[id];
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;

        html += `
          <div class="summary-item">
            <img src="${item.img}" alt="${item.name}">
            <div style="flex:1;">
              <p style="margin:0 0 4px; font-size:14px; font-weight:600;">${item.name}</p>
              <p style="margin:0; font-size:12px; color:#999;">${item.qty} x $${item.price.toFixed(2)}</p>
            </div>
            <span style="font-weight:600;">$${itemTotal.toFixed(2)}</span>
          </div>
        `;
      }

      summaryBox.innerHTML = html;
      document.getElementById("summarySubtotal").textContent = `$${subtotal.toFixed(2)}`;
      document.getElementById("summaryDelivery").textContent = `$${deliveryFee.toFixed(2)}`;
      document.getElementById("summaryTotal").textContent = `$${(subtotal + deliveryFee).toFixed(2)}`;
    }

    function updateSummary() {
      const name = document.getElementById("fullName").value;
      const phone = document.getElementById("phone").value;
      const street = document.getElementById("street").value;
      const city = document.getElementById("city").value;
      const pincode = document.getElementById("pincode").value;
      const landmark = document.getElementById("landmark").value;

      document.getElementById("sumNamePhone").textContent = `${name || 'Guest'} - ${phone || 'N/A'}`;
      document.getElementById("sumAddress").textContent =
        `${street || ''}, ${city || ''} - ${pincode || ''}${landmark ? ', ' + landmark : ''}`;
      document.getElementById("sumPayment").textContent =
        paymentMethod === "card" ? "CREDIT CARD" : "CASH ON DELIVERY";
    }

    function placeOrder() {
      updateSummary();
      document.getElementById("checkoutMain").classList.add("hidden");
      document.getElementById("confirmation").classList.remove("hidden");
    }

    function finishOrder() {
      closeCheckoutModal();
      clearCart();
      document.getElementById("checkoutForm").reset();
      resetCheckout();
    }

    document.querySelectorAll("#checkoutForm input").forEach(input => {
      input.addEventListener("input", () => {
        input.classList.remove("border-red");
      });
    });

    window.addEventListener("click", function(e) {
      const overlay = document.getElementById("checkoutOverlay");
      if (e.target === overlay) closeCheckoutModal();
    });

    function addBotMessage(text) {
      const messages = document.getElementById("chatbotMessages");
      const div = document.createElement("div");
      div.className = "chat-msg bot-msg";
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function addUserMessage(text) {
      const messages = document.getElementById("chatbotMessages");
      const div = document.createElement("div");
      div.className = "chat-msg user-msg";
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function toggleChatbot() {
      const box = document.getElementById("chatbotBox");
      box.classList.toggle("open");

      if (box.classList.contains("open") && !chatbotInitialized) {
        addBotMessage("Hi 👋 Welcome to Taste Haven Hotel.\nWe are an elegant Italian restaurant known for fresh ingredients, handmade pasta, wood-fired favorites, desserts, and warm dining experiences.\nYou can ask about menu, booking, delivery, or type a dish name to add it to cart.");
        chatbotInitialized = true;
      }
    }

    function sendSuggestion(text) {
      document.getElementById("chatbotInput").value = text;
      handleChat();
    }

    function askProductName() {
      const productName = prompt("Enter product name to add to cart:");

      if (!productName || !productName.trim()) return;

      const item = findMenuItemByText(productName.trim());

      if (item) {
        addToCart(item.id, 1);
        addBotMessage(`✅ Added 1 x ${item.name} to your cart.`);
      } else {
        addBotMessage("❌ Product not found. Please type the exact product name.");
      }
    }

    function findMenuItemByText(text) {
      const cleaned = text.toLowerCase().replace(/[^\w\s]/g, " ").replace(/\s+/g, " ").trim();
      if (!cleaned) return null;

      const exact = menuData.find(item => item.name.toLowerCase() === cleaned);
      if (exact) return exact;

      const strongIncludes = menuData.find(item => {
        const name = item.name.toLowerCase();
        return cleaned.length >= 4 && (name.includes(cleaned) || cleaned.includes(name));
      });
      if (strongIncludes) return strongIncludes;

      const words = cleaned.split(" ").filter(word => word.length >= 3);
      if (words.length === 0) return null;

      let bestItem = null;
      let bestScore = 0;

      menuData.forEach(item => {
        const itemWords = item.name.toLowerCase().split(" ");
        let score = 0;

        words.forEach(word => {
          if (itemWords.some(w => w === word || w.includes(word) || word.includes(w))) {
            score++;
          }
        });

        if (score > bestScore) {
          bestScore = score;
          bestItem = item;
        }
      });

      return bestScore >= 2 ? bestItem : null;
    }

    function extractQuantity(text) {
      const qtyMatch = text.match(/\b(\d+)\b/);
      if (qtyMatch) return parseInt(qtyMatch[1], 10);
      return 1;
    }

    function handleChatCartAction(text) {
      const lower = text.toLowerCase().trim();

      const blockedMessages = [
        "hi","hii","hello","hey",
        "book","book table","reservation","table reservation",
        "about","about restaurant","about savoria",
        "hours","opening hours","location","address",
        "contact","phone","delivery","payment","checkout",
        "menu","best dishes","popular","recommended"
      ];

      if (blockedMessages.includes(lower)) return null;

      const hasExplicitCartIntent =
        lower.includes("add") ||
        lower.includes("cart") ||
        lower.includes("qty") ||
        lower.includes("quantity");

      const cleanedText = lower
        .replace(/\bok\b/g, "")
        .replace(/\bplease\b/g, "")
        .replace(/\badd\b/g, "")
        .replace(/\bto\b/g, "")
        .replace(/\bthe\b/g, "")
        .replace(/\bmy\b/g, "")
        .replace(/\bcart\b/g, "")
        .replace(/\bchart\b/g, "")
        .replace(/\bquantity\b/g, "")
        .replace(/\bqty\b/g, "")
        .replace(/\bof\b/g, "")
        .replace(/\b\d+\b/g, "")
        .trim();

      let item = null;
      const qty = extractQuantity(lower);

      if (hasExplicitCartIntent) {
        item = findMenuItemByText(cleanedText);
      } else {
        item = findMenuItemByText(lower);
      }

      if (!item) return null;

      addToCart(item.id, qty);
      return `✅ Added ${qty} x ${item.name} to your cart.`;
    }

    function getBotResponse(text) {
      const cleanText = text.trim().toLowerCase();

      if (cleanText === "hi" || cleanText === "hello" || cleanText === "hey" || cleanText === "hii") {
        return "Hi 👋 Welcome to Taste Haven Hotel.\nTaste Haven Hotel is a stylish Italian restaurant serving pizza, pasta, burgers, salads, desserts, breakfast dishes, and refreshing drinks.\nWe focus on fresh ingredients, warm hospitality, and a premium dining experience.";
      }

      if (cleanText.includes("about restaurant") || cleanText.includes("about savoria") || cleanText === "about") {
        return "Taste Haven Hotel is a modern Italian-style restaurant known for handcrafted dishes, premium ingredients, elegant ambiance, and friendly service.\nWe offer dine-in reservations, takeaway, and delivery.";
      }

      if (
        cleanText.includes("reservation") ||
        cleanText.includes("book table") ||
        cleanText === "book" ||
        cleanText === "table" ||
        cleanText.includes("table reservation")
      ) {
        setTimeout(() => {
          goTable();
        }, 400);
        return "Taking you to the Book Table section now 📅";
      }

      if (cleanText.includes("best") || cleanText.includes("popular") || cleanText.includes("recommended")) {
        return "Our popular dishes are:\n• Truffle Mushroom Pizza\n• Lobster Ravioli\n• Classic Smash Burger\n• Chocolate Lava Cake\n• Fresh Lemonade";
      }

      if (cleanText.includes("menu")) {
        return "You can explore our menu section for Pizza, Burger, Pasta, Appetizers, Sea Food, Side, Breakfast, Beverages, Salad, and Dessert.";
      }

      if (cleanText.includes("pizza")) {
        return "We have delicious pizzas like:\n• Margherita Pizza - $14.99\n• Truffle Mushroom Pizza - $18.99\n• Spicy Pepperoni Pizza - $16.99\n• BBQ Chicken Pizza - $17.49";
      }

      if (cleanText.includes("burger")) {
        return "Our burger options include:\n• Classic Smash Burger - $13.99\n• BBQ Bacon Burger - $15.99\n• Beyond Meat Burger - $15.49\n• Breakfast Burger - $16.99";
      }

      if (cleanText.includes("pasta")) {
        return "Our pasta favorites are:\n• Garden Pesto Pasta - $14.99\n• Lobster Ravioli - $20.99\n• Lasagna Classico - $18.99";
      }

      if (cleanText.includes("dessert") || cleanText.includes("sweet")) {
        return "Desserts available:\n• Chocolate Lava Cake - $9.99\n• Tiramisu - $8.99\n• New York Cheesecake - $9.49\n• Creme Brulee - $9.99\n• Red Velvet Cake - $8.99";
      }

      if (cleanText.includes("drink") || cleanText.includes("beverage")) {
        return "Current beverages:\n• Fresh Lemonade - $4.49\n• Iced Caramel Macchiato - $5.49";
      }

      if (cleanText.includes("time") || cleanText.includes("hours") || cleanText.includes("open")) {
        return "Opening Hours:\n• Mon — Thu: 5pm — 10pm\n• Fri — Sat: 5pm — 11pm\n• Sunday: 4pm — 9pm";
      }

      if (cleanText.includes("location") || cleanText.includes("address") || cleanText.includes("where")) {
        return "We are located at:\n123 Via Roma, New York, NY 10001";
      }

      if (cleanText.includes("phone") || cleanText.includes("call") || cleanText.includes("contact")) {
        return "You can contact Taste Haven Hotelat:\n📞 +1 (212) 555-0199\n✉️ hello@Taste Haven Hotel.com";
      }

      if (cleanText.includes("delivery")) {
        return "Yes, delivery is available. A delivery fee of $2.00 is added during checkout.";
      }

      if (cleanText.includes("checkout") || cleanText.includes("payment")) {
        return "At checkout you can enter your details, address, and choose card or cash on delivery.";
      }

      const cartReply = handleChatCartAction(cleanText);
      if (cartReply) return cartReply;

      return "I can help with menu, restaurant details, reservations, delivery, and cart actions.\nTry typing:\n• hi\n• about restaurant\n• margherita pizza\n• 2 garlic bread\n• add 3 fresh lemonade";
    }

    function handleChat() {
      const input = document.getElementById("chatbotInput");
      const userText = input.value.trim();
      if (!userText) return;

      addUserMessage(userText);
      input.value = "";

      setTimeout(() => {
        const reply = getBotResponse(userText);
        addBotMessage(reply);
      }, 300);
    }

    document.getElementById("chatbotInput").addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        handleChat();
      }
    });

    displayMenu(menuData);
    updateCartUI();
