// Ürünler veri tabanı
const products = [
    // Bileklikler
    {
        id: 1,
        name: "Gümüş Bileklik",
        category: "bileklik",
        price: 150,
        emoji: "✨",
        description: "Parlak gümüş bileklik"
    },
    {
        id: 2,
        name: "Altın Bileklik",
        category: "bileklik",
        price: 200,
        emoji: "💛",
        description: "Şık altın bileklik"
    },
    {
        id: 3,
        name: "Taş Bileklik",
        category: "bileklik",
        price: 120,
        emoji: "💎",
        description: "Doğal taşlı bileklik"
    },
    
    // Kolyeler
    {
        id: 4,
        name: "Gümüş Kolye",
        category: "kolye",
        price: 180,
        emoji: "🔗",
        description: "Zarif gümüş kolye"
    },
    {
        id: 5,
        name: "Altın Kolye",
        category: "kolye",
        price: 250,
        emoji: "👑",
        description: "Lüks altın kolye"
    },
    {
        id: 6,
        name: "Taş Kolye",
        category: "kolye",
        price: 160,
        emoji: "💜",
        description: "Renkli taşlı kolye"
    },
    
    // Yüzükler
    {
        id: 7,
        name: "Gümüş Yüzük",
        category: "yuzuk",
        price: 100,
        emoji: "💍",
        description: "Klasik gümüş yüzük"
    },
    {
        id: 8,
        name: "Altın Yüzük",
        category: "yuzuk",
        price: 180,
        emoji: "✨",
        description: "Şık altın yüzük"
    },
    {
        id: 9,
        name: "Taşlı Yüzük",
        category: "yuzuk",
        price: 140,
        emoji: "💎",
        description: "Elmas taşlı yüzük"
    }
];

let cart = [];
let currentFilter = 'all';

// Sayfayı yükle
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    loadCartFromStorage();
    updateCartCount();
});

// Ürünleri göster
function displayProducts(productsToShow) {
    const productsSection = document.getElementById('products');
    productsSection.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <p class="product-price">${product.price}₺</p>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                Sepete Ekle
            </button>
        `;
        productsSection.appendChild(productCard);
    });
}

// Kategoriye göre filtrele
function filterProducts(category) {
    currentFilter = category;
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

// Sepete ekle
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCartToStorage();
    updateCartCount();
    displayCart();
    
    // Sepeti otomatik aç
    document.getElementById('cart-panel').classList.add('active');
}

// Sepetten kaldır
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartCount();
    displayCart();
}

// Sepeti göster
function displayCart() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalSpan = document.getElementById('cartTotal');
    
    cartItemsDiv.innerHTML = '';
    let total = 0;
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align: center; color: #999;">Sepetiniz boş</p>';
        cartTotalSpan.textContent = '0₺';
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price}₺ x ${item.quantity} = ${itemTotal}₺</div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Sil</button>
            `;
            cartItemsDiv.appendChild(cartItem);
        });
        
        cartTotalSpan.textContent = total + '₺';
    }
    
    // WhatsApp linki güncelle
    updateWhatsappLink(total);
}

// WhatsApp linki oluştur
function updateWhatsappLink(total) {
    let message = 'Merhaba! ÖZSE Jewelry\'den siparişim var:%0A%0A';
    
    cart.forEach(item => {
        message += `${item.name} x${item.quantity} = ${item.price * item.quantity}₺%0A`;
    });
    
    message += `%0AToplam: ${total}₺`;
    
    const whatsappBtn = document.getElementById('whatsappBtn');
    whatsappBtn.href = `https://wa.me/905015438861?text=${message}`;
}

// Sepet panelini aç/kapat
function toggleCart() {
    const cartPanel = document.getElementById('cart-panel');
    cartPanel.classList.toggle('active');
    displayCart();
}

// Sepet sayısını güncelle
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Local Storage'a kaydet
function saveCartToStorage() {
    localStorage.setItem('ozseJewelryCart', JSON.stringify(cart));
}

// Local Storage'dan yükle
function loadCartFromStorage() {
    const saved = localStorage.getItem('ozseJewelryCart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}
