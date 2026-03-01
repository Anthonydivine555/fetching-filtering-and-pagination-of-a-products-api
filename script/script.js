import {categoryGroups} from './categories.js'

const categoryContainer = document.querySelector('.category-container')
const backBtn = document.querySelector('.back-btn')
const productsContainer = document.querySelector('.js-products-section')
const paginationContainer = document.querySelector('.pagination-container')
const searchBox = document.getElementById('search-box')
let currentCategory  = null;
let currentPage = 1;
const limit = 20;
let currentSearch = "";



fetchProducts()
currentCategory
async function fetchProducts(page = 1, category = null, search) {
  currentPage = page;
  currentCategory = category;
  currentSearch = search;
  const skip = (page - 1) * limit;
  let url;
  if (search) {
     url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
  }else if (category) {
    url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
  } else {
    url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
  }

  productsContainer.innerHTML = `
    <div class="text-center py-10">
      Loading...
    </div>
  `;

  paginationContainer.innerHTML = ""

 try {
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error("Server responded with error");
    }

    const data = await res.json();

    renderProducts(data.products);
    renderPagination(data.total, page);

  } catch (error) {
    handleFetchError(error, page, category, search);
  }}

function handleFetchError(error, page, category, search) {
  console.error("Network error:", error);

  productsContainer.innerHTML = `
    <div class="text-center py-10 flex flex-col items-center gap-4">
      <p class="text-red-500 font-semibold">
        Failed to load products.
      </p>
      <button 
        class="retry-btn bg-blue-700 text-white px-4 py-2 rounded"
      >
        Retry
      </button>
    </div>
  `;

  paginationContainer.innerHTML = "";

  const retryBtn = document.querySelector(".retry-btn");

  retryBtn.addEventListener("click", () => {
    fetchProducts(page, category, search);
  });
}

function renderProducts(products) {
  if (!products || products.length === 0) {
    productsContainer.innerHTML = `
      <div class="text-center py-10 text-gray-500">
        No products found.
      </div>
    `;
    paginationContainer.innerHTML = "";
    return;
  }
  let generateHtml = ''; 

  products.forEach(product => {
    const rating = Math.ceil(product.rating)
  generateHtml += `
    <div class="flex flex-col gap-4">
      <div class="w-full h-[200px] md:h-[270px] rounded-md bg-slate-200 relative group overflow-hidden flex justify-center items-center">
        <div class="w-[190px] h-[180px]" style="background-image: url('${product.thumbnail}'); background-position: center; background-repeat: no-repeat; background-size: auto;"></div>

        <button type="button" class="add-to-cart absolute w-full py-3 bg-blue-700 text-white cursor-pointer bottom-0 flex justify-center items-center opacity-100 hover:opacity-50 active:opacity-70 transition-all 300-duration ease-in js-cart-button" data-product-id ="${product.id}">Add to Cart</button>
      </div>
        
      <div class="flex flex-col gap-[5px] h-[60px]">
        <h2 class="text-[16px] font-medium">${product.title}</h2>
        <div class="flex gap-3">
          <span class="text-[#DB4444]">$${product.price}</span>
          <div class="w-[100] h-[20px]">
            <img src="images/${rating}star.png" alt="">
          </div>
        </div>
      </div>
    </div>
  `
  });

  productsContainer.innerHTML = generateHtml
  document.querySelectorAll('.add-to-cart').forEach(btn => { 
    btn.addEventListener('click', () => {
      alert("Product added to cart!");
      console.log('clicked')
    })
  }) 
}

function renderPagination(totalItems, currentPage) {
  paginationContainer.innerHTML = '';

  const totalPages = Math.ceil(totalItems / limit);

  console.log(totalPages)

  if (totalPages <= 1) {
    paginationContainer.innerHTML = '';
    return;
  }
  const prevBtn = document.createElement('button');
  prevBtn.textContent = 'Prev';
  prevBtn.classList.add('border-2','border-blue-700','py-2','px-4');

  if (currentPage === 1) {
    prevBtn.disabled = true;
    prevBtn.classList.add('opacity-40','cursor-not-allowed');
  }

  prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
      fetchProducts(currentPage - 1, currentCategory, currentSearch);
      productsContainer.scrollIntoView({ behavior: "smooth" });
    }
  });

  
  paginationContainer.appendChild(prevBtn);

  const maxVisible = 5;
  let start = Math.max(1, currentPage - 2);
  let end = Math.min(totalPages, start + maxVisible - 1);

  if (end - start < maxVisible - 1) {
    start = Math.max(1, end - maxVisible + 1);
  }

  for (let i = start; i <= end; i++) {
    const btn = document.createElement('button');
    btn.classList.add('border-2', 'border-blue-700', 'py-2', 'px-4')
    btn.textContent = i;

    if (i === currentPage) {
      btn.classList.add('bg-blue-700', 'text-white');
    }

    btn.addEventListener('click', () => {
      fetchProducts(i, currentCategory, currentSearch);
      productsContainer.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });

    paginationContainer.appendChild(btn);
  }

  const nextBtn = document.createElement('button');
  nextBtn.textContent = 'Next';
  nextBtn.classList.add('border-2','border-blue-700','py-2','px-4');

  if (currentPage === totalPages) {
    nextBtn.disabled = true;
    nextBtn.classList.add('opacity-40','cursor-not-allowed');
  }

  nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) {
      fetchProducts(currentPage + 1, currentCategory, currentSearch);
      productsContainer.scrollIntoView({ behavior: "smooth" });
    }
  });

  paginationContainer.appendChild(nextBtn);
}

function createButton(text) {
  const btn = document.createElement('button');
  btn.textContent = text;

  btn.classList.add(
    'border-2', 
    'border-blue-700', 
    'rounded-[10px]', 
    'bg-white', 
    'text-black', 
    'hover:bg-blue-400', 
    'hover:text-white',
    'py-3', 
    'px-6', 
    'transition-all', 
    'duration-300', 
    'font-semibold', 
    'cursor-pointer', 
    'text-[clamp(0.9rem,2.5vw,1rem)]',
    'category-btn'
  );

  return btn;
}

function handleActiveButton(clickedBtn) {
  const allButtons = document.querySelectorAll('.category-btn');

  allButtons.forEach(btn => {
    btn.classList.remove('bg-blue-700', 'text-white');
    btn.classList.add('bg-white', 'text-black');
  });

  clickedBtn.classList.add('bg-blue-700', 'text-white');
  clickedBtn.classList.remove('bg-white', 'text-black');
}

renderGroupButtons();
// for group-categories
function renderGroupButtons() {
  categoryContainer.innerHTML = '';

  const allBtn = createButton('All');

  allBtn.addEventListener('click', () => {
    fetchProducts();

    handleActiveButton(allBtn);
  });

  categoryContainer.appendChild(allBtn);

  Object.keys(categoryGroups).forEach(group => {
    const btn = createButton(group);

    btn.addEventListener('click', () => {
      handleActiveButton(btn);
      renderSubcategoryButtons(group);
      const firstCategory = categoryGroups[group][0];
      fetchProducts(1, firstCategory);
    });

    categoryContainer.appendChild(btn);
  });

  // Make first button active automatically
  const firstBtn = categoryContainer.querySelector('.category-btn');
  if (firstBtn) handleActiveButton(firstBtn);
}


// for subcategory
function renderSubcategoryButtons(group) {
  categoryContainer.innerHTML = '';

  backBtn.classList.remove('hidden');

  backBtn.onclick = () => {
    renderGroupButtons();
    backBtn.classList.add('hidden');
    fetchProducts();
  };

  categoryContainer.appendChild(backBtn);

  categoryGroups[group].forEach(sub => {
    const btn = createButton(sub);

    btn.addEventListener('click', () => {
     currentPage = 1 
     currentCategory = sub
      fetchProducts(currentPage, currentCategory);

      handleActiveButton(btn);
    });

    categoryContainer.appendChild(btn);
  });

  // Make first subcategory active automatically
  const firstBtn = categoryContainer.querySelector('.category-btn');
  if (firstBtn) handleActiveButton(firstBtn);
}


searchBox.addEventListener("input", () => {
  handleSearch()
});

function handleSearch() {
  currentSearch = searchBox.value.trim();
  currentPage = 1;

  if (currentSearch !== "") {
    categoryContainer.classList.add("hidden");
    backBtn.classList.add("hidden");

    fetchProducts(currentPage, currentCategory, currentSearch);
  } else {
    categoryContainer.classList.remove("hidden");
    if (currentCategory) {
      renderSubcategoryButtons(currentCategory);
    } else {
      renderGroupButtons();
    }

    fetchProducts(currentPage, currentCategory);
  }
}