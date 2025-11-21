// Toggle Location Dropdown
const locationToggle = document.getElementById('locationToggle');
const locationDropdown = document.getElementById('locationDropdown');
locationToggle.addEventListener('click', (e) => {
    e.stopPropagation(); 
    locationDropdown.classList.toggle('active');
});

// Toggle Favorites Dropdown
const favoritesToggle = document.getElementById('favoritesToggle');
const favoritesDropdown = document.getElementById('favoritesDropdown');
favoritesToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    favoritesDropdown.classList.toggle('active');
});

// Toggle Deals Dropdown
const dealsToggle = document.getElementById('dealsToggle');
const dealsDropdown = document.getElementById('dealsDropdown');
dealsToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    dealsDropdown.classList.toggle('active');
});

// Toggle Departments Dropdown
const departmentToggle = document.querySelector('.department-btn');
const departmentDropdown = document.querySelector('.department-dropdown-content');
departmentToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    departmentDropdown.classList.toggle('active');
});

////Toggle Services Dropdown

const servicesToggle = document.querySelector('.services-btn');
const servicesDropdown = document.querySelector('.services-dropdown-content');
servicesToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    servicesDropdown.classList.toggle('active');
});

// Close dropdowns when clicking outside
document.addEventListener('click', () => {
    locationDropdown.classList.remove('active');
    favoritesDropdown.classList.remove('active');
    dealsDropdown.classList.remove('active');
    departmentDropdown.classList.remove('active');
    servicesDropdown.classList.remove('active');
});


////Positive Negative Select all counter blocks ///////////

/* const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
  const count = counter.querySelector('.count');
  const negative = counter.querySelector('.negative');
  const positive = counter.querySelector('.positive');

  negative.addEventListener("click", () => {
    const currentValue = parseInt(count.innerText);
    if (currentValue > 0) {
      count.innerText = currentValue - 1;
    }
  });

  positive.addEventListener("click", () => {
    const currentValue = parseInt(count.innerText);
    count.innerText = currentValue + 1;
  });
});
 */

///// Video section ///////

// Play/pause video on hover
document.querySelectorAll(".video-item video").forEach(video => {
    video.addEventListener("mouseenter", () => video.play());
    video.addEventListener("mouseleave", () => video.pause());
});


//// cart item////


document.addEventListener("DOMContentLoaded", function () {
    const cartItemsSpan = document.getElementById("cart-items");
    const cartTotalSpan = document.getElementById("cart-total");
    const positiveButtons = document.querySelectorAll(".positive");
    const negativeButtons = document.querySelectorAll(".negative");

    let totalItems = 0;
    let totalPrice = 0;

    function updateCartDisplay() {
        cartItemsSpan.textContent = totalItems;
        cartTotalSpan.textContent = totalPrice;
    }

    positiveButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const countSpan = button.parentElement.querySelector(".count");
            const priceText = button.closest(".candle-item").querySelector(".candle-rupee").textContent;
            const price = parseInt(priceText.replace(/[^\d]/g, ""));  //////replace(/[^\d]/g, "") removes all non-digit characters.



            let currentCount = parseInt(countSpan.textContent);
            currentCount += 1;
            countSpan.textContent = currentCount;

            totalItems += 1;
            totalPrice += price;

            updateCartDisplay();
        });
    });

    negativeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const countSpan = button.parentElement.querySelector(".count");
            const priceText = button.closest(".candle-item").querySelector(".candle-rupee").textContent;
            const price = parseInt(priceText.replace(/[^\d]/g, ""));

            let currentCount = parseInt(countSpan.textContent);
            if (currentCount > 0) {
                currentCount -= 1;
                countSpan.textContent = currentCount;

                totalItems -= 1;
                totalPrice -= price;

                updateCartDisplay();
            }
        });
    });
});


////// Pharmacy dropdown /////////

const btnOne = document.getElementById('btnOne');
const dropdownOne = document.getElementById('dropdownOne');

const btnTwo = document.getElementById('btnTwo');
const dropdownTwo = document.getElementById('dropdownTwo');

const btnThree = document.getElementById('btnThree');
const dropdownThree = document.getElementById('dropdownThree');

// Toggle dropdown and arrow
function toggleDropdown(btn, dropdown) {
  const isActive = dropdown.classList.contains('active');

  closeAllDropdowns(); // close others

  if (!isActive) {
    dropdown.classList.add('active');
    btn.classList.add('active');
  }
}

// Close all
function closeAllDropdowns() {
  document.querySelectorAll('.dropdown-content').forEach(d => d.classList.remove('active'));
  document.querySelectorAll('.dropdown-btn').forEach(b => b.classList.remove('active'));
}

// Button event listeners
btnOne.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleDropdown(btnOne, dropdownOne);
});

btnTwo.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleDropdown(btnTwo, dropdownTwo);
});

btnThree.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleDropdown(btnThree, dropdownThree);
});

// Click outside to close
document.addEventListener('click', () => {
  closeAllDropdowns();
});


/* Image slide */

document.getElementById('slideLeft').addEventListener('click', function () {
  document.getElementById('imageSlider').scrollBy({ left: -300, behavior: 'smooth' });
});

document.getElementById('slideRight').addEventListener('click', function () {
  document.getElementById('imageSlider').scrollBy({ left: 300, behavior: 'smooth' });
});
