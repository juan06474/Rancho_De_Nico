document.addEventListener('DOMContentLoaded', function() {
    let cart = [];
    const cartButton = document.getElementById('cart-button');
    const cartOverlay = document.getElementById('cart-overlay');
    const closeCart = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const clearCart = document.getElementById('clear-cart');
    const checkoutButton = document.getElementById('checkout');
    const cartCount = document.querySelector('.cart-count');
    cartButton.addEventListener('click', function(e) {
        e.preventDefault();
        cartOverlay.style.display = 'flex';
        updateCartUI();
    });

    closeCart.addEventListener('click', function() {
        cartOverlay.style.display = 'none';
    });

    cartOverlay.addEventListener('click', function(e) {
        if (e.target === cartOverlay) {
            cartOverlay.style.display = 'none';
        }
    });

    document.querySelectorAll('.btn-add').forEach(button => {
        button.addEventListener('click', function() {
            const menuItem = this.closest('.menu-item');
            const id = menuItem.dataset.id;
            const name = menuItem.dataset.name;
            const price = parseInt(menuItem.dataset.price);
            
            addToCart(id, name, price);
        });
    });

    clearCart.addEventListener('click', function() {
        cart = [];
        updateCartUI();
    });
    checkoutButton.addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Tu carrito está vacío');
            return;
        }
        alert('Pedido realizado con éxito! Total: $' + getCartTotal());
        cart = [];
        updateCartUI();
        cartOverlay.style.display = 'none';
    });
    function addToCart(id, name, price) {
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id,
                name,
                price,
                quantity: 1
            });
        }
        
        updateCartUI();
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = `${name} agregado al carrito`;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 2000);
    }

    function updateCartUI() {
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-message">Tu carrito está vacío</p>';
            cartCount.textContent = '0';
            cartTotal.textContent = '$0';
            return;
        }
        
        cart.forEach(item => {
            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            
            cartItemElement.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${(item.price * item.quantity).toLocaleString()}</div>
                </div>
                <div class="cart-item-actions">
                    <button class="btn-quantity minus" data-id="${item.id}">-</button>
                    <span class="cart-item-quantity">${item.quantity}</span>
                    <button class="btn-quantity plus" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            cartItemsContainer.appendChild(cartItemElement);
        });
        
        cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
        cartTotal.textContent = `$${getCartTotal().toLocaleString()}`;
        
        document.querySelectorAll('.btn-quantity.minus').forEach(button => {
            button.addEventListener('click', function() {
                const id = this.dataset.id;
                updateQuantity(id, -1);
            });
        });
        
        document.querySelectorAll('.btn-quantity.plus').forEach(button => {
            button.addEventListener('click', function() {
                const id = this.dataset.id;
                updateQuantity(id, 1);
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function() {
                const id = this.dataset.id;
                removeFromCart(id);
            });
        });
    }

    function updateQuantity(id, change) {
        const item = cart.find(item => item.id === id);
        
        if (item) {
            item.quantity += change;
            
            if (item.quantity <= 0) {
                cart = cart.filter(item => item.id !== id);
            }
            
            updateCartUI();
        }
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
    }

    function getCartTotal() {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu ul');
    
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
    
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navMenu.style.display = 'flex';
        } else {
            navMenu.style.display = 'none';
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.classList.contains('cart-btn')) return;
            
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            if (window.innerWidth <= 768) {
                navMenu.style.display = 'none';
            }
        });
    });
});

document.getElementById('checkout').addEventListener('click', function() {
    alert('Por favor realiza el pago escaneando el código QR de Nequi o enviando al número indicado. ¡Gracias por tu compra!');
});