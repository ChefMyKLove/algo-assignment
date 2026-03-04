// inventory.js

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
    this.byId = new Map();        // O(1) lookup by ID
  }

  add(id, name, category, price, quantity) {
    if (this.byId.has(id)) {
      console.log(`Product ID ${id} already exists`);
      return false;
    }
    const p = new Product(id, name, category, price, quantity);
    this.products.push(p);
    this.byId.set(id, p);
    console.log(`Added ${p.name} (ID: ${id})`);
    return true;
  }

  update(id, updates) {
    const p = this.byId.get(id);
    if (!p) return false;
    Object.assign(p, updates);
    console.log(`Updated ${p.name}`);
    return true;
  }

  delete(id) {
    if (!this.byId.has(id)) return false;
    const p = this.byId.get(id);
    this.products = this.products.filter(prod => prod.id !== id);
    this.byId.delete(id);
    console.log(`Deleted ${p.name}`);
    return true;
  }

  // ─── Search ───────────────────────────────────────
  findById(id) {
    return this.byId.get(id) || null;
  }

  // Requires products to be sorted by name first
  binarySearchByName(name) {
    let left = 0;
    let right = this.products.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const cmp = this.products[mid].name.localeCompare(name);
      if (cmp === 0) return this.products[mid];
      if (cmp < 0) left = mid + 1;
      else right = mid - 1;
    }
    return null;
  }

  // ─── Sorting ──────────────────────────────────────
  sortByName()    { this.products.sort((a,b) => a.name.localeCompare(b.name));    }
  sortByPrice()   { this.products.sort((a,b) => a.price - b.price);               }
  sortByCategory(){ this.products.sort((a,b) => a.category.localeCompare(b.category)); }

  // ─── Filters (at least two) ──────────────────────
  getByCategory(cat) {
    return this.products.filter(p => p.category === cat.toLowerCase());
  }

  getInPriceRange(min, max) {
    return this.products.filter(p => p.price >= min && p.price <= max);
  }

  print() {
    console.table(this.products.map(p => ({
      ID: p.id,
      Name: p.name,
      Category: p.category,
      Price: `$${p.price.toFixed(2)}`,
      Qty: p.quantity
    })));
  }
}

// Demo
const store = new Inventory();

store.add(1001, "Wireless Mouse", "electronics", 29.99, 45);
store.add(1002, "Mechanical Keyboard", "electronics", 89.50, 12);
store.add(1003, "Blue T-Shirt", "clothing", 19.99, 80);
store.add(1004, "Coffee Mug", "kitchen", 12.49, 120);

store.print();

store.sortByPrice();
console.log("\nSorted by price:");
store.print();

console.log("\nSearch 'Wireless Mouse':", store.binarySearchByName("Wireless Mouse"));

console.log("\nElectronics only:");
console.table(store.getByCategory("electronics"));
