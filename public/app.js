class Product {
  constructor(id, name, category, price, quantity) {
    this.id = id;
    this.name = name.trim();
    this.category = category.trim().toLowerCase();
    this.price = Number(price);
    this.quantity = Number(quantity);
  }
}

class Inventory {
  constructor() {
    this.products = [];
    this.byId = new Map();
  }
  add(id, name, category, price, quantity) {
    if (this.byId.has(id)) return false;
    const p = new Product(id, name, category, price, quantity);
    this.products.push(p);
    this.byId.set(id, p);
    return true;
  }
  sortByName() { this.products.sort((a,b) => a.name.localeCompare(b.name)); }
  sortByPrice(){ this.products.sort((a,b) => a.price - b.price); }
  sortByCategory(){ this.products.sort((a,b) => a.category.localeCompare(b.category)); }
  getByCategory(cat){ return this.products.filter(p => p.category === (cat||'').toLowerCase()); }
  getInPriceRange(min,max){ return this.products.filter(p => p.price >= min && p.price <= max); }
  findById(id){ return this.byId.get(id) || null; }
  binarySearchByName(name){
    let left=0, right=this.products.length-1;
    while(left<=right){
      const mid = Math.floor((left+right)/2);
      const cmp = this.products[mid].name.localeCompare(name);
      if(cmp===0) return this.products[mid];
      if(cmp<0) left=mid+1; else right=mid-1;
    }
    return null;
  }
}

const store = new Inventory();
store.add(1001, "Wireless Mouse", "electronics", 29.99, 45);
store.add(1002, "Mechanical Keyboard", "electronics", 89.50, 12);
store.add(1003, "Blue T-Shirt", "clothing", 19.99, 80);
store.add(1004, "Coffee Mug", "kitchen", 12.49, 120);

const tbody = document.querySelector('#products tbody');
function renderProducts(products){
  tbody.innerHTML = '';
  products.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${p.id}</td><td>${p.name}</td><td>${p.category}</td><td>$${p.price.toFixed(2)}</td><td>${p.quantity}</td>`;
    tbody.appendChild(tr);
  });
}

renderProducts(store.products);

document.getElementById('sortName').addEventListener('click', ()=>{ store.sortByName(); renderProducts(store.products); });
document.getElementById('sortPrice').addEventListener('click', ()=>{ store.sortByPrice(); renderProducts(store.products); });
document.getElementById('sortCategory').addEventListener('click', ()=>{ store.sortByCategory(); renderProducts(store.products); });

document.getElementById('applyFilters').addEventListener('click', ()=>{
  let results = store.products.slice();
  const cat = document.getElementById('filterCategory').value.trim();
  const min = parseFloat(document.getElementById('minPrice').value || '-Infinity');
  const max = parseFloat(document.getElementById('maxPrice').value || 'Infinity');
  if(cat) results = results.filter(p => p.category === cat.toLowerCase());
  results = results.filter(p => p.price >= min && p.price <= max);
  renderProducts(results);
});

document.getElementById('searchBtn').addEventListener('click', ()=>{
  const name = document.getElementById('searchName').value.trim();
  if(!name) return;
  store.sortByName();
  const found = store.binarySearchByName(name);
  if(found){
    renderProducts([found]);
  } else {
    alert('Not found');
  }
});
