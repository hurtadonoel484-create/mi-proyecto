// Main Application JavaScript - Pedidos Express
class PedidosExpressApp {
    constructor() {
        this.currentUser = null;
        this.cart = [];
        this.currentCategory = null;
        this.searchQuery = '';
        this.favorites = [];
        this.init();
    }

    init() {
        this.loadUserSession();
        this.loadCart();
        this.loadFavorites();
        this.bindEvents();
        this.renderCategories();
        this.renderProducts();
        this.renderOffers();
        this.updateCartCount();
        this.setCurrentYear();
    }

    // User Session Management
    loadUserSession() {
        const userData = localStorage.getItem('currentUser');
        if (userData) {
            this.currentUser = JSON.parse(userData);
            this.updateUserInfo();
        } else {
            // Redirect to auth if not logged in
            if (!window.location.pathname.includes('auth.html')) {
                window.location.href = 'auth.html';
            }
        }
    }

    updateUserInfo() {
        const userNameElement = document.getElementById('userName');
        const userEmailElement = document.getElementById('userEmail');
        
        if (userNameElement && userEmailElement && this.currentUser) {
            userNameElement.textContent = this.currentUser.name;
            userEmailElement.textContent = this.currentUser.email;
        }
    }

    logout() {
        localStorage.removeItem('currentUser');
        this.currentUser = null;
        window.location.href = 'auth.html';
    }

    // Cart Management
    loadCart() {
        const cartData = localStorage.getItem('cart');
        if (cartData) {
            this.cart = JSON.parse(cartData);
        }
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    addToCart(product, quantity = 1) {
        const existingItem = this.cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                ...product,
                quantity: quantity
            });
        }
        
        this.saveCart();
        
        Swal.fire({
            title: '¡Producto agregado!',
            text: `${product.name} se agregó al carrito`,
            icon: 'success',
            timer: 2000,
            showConfirmButton: false
        });
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.renderCart();
    }

    updateCartItemQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.renderCart();
            }
        }
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
        this.renderCart();
        
        Swal.fire({
            title: 'Carrito vaciado',
            text: 'Se han eliminado todos los productos del carrito',
            icon: 'info',
            timer: 2000,
            showConfirmButton: false
        });
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    updateCartCount() {
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            const totalItems = this.cart.reduce((total, item) => total + item.quantity, 0);
            if (totalItems > 0) {
                cartCount.textContent = totalItems;
                cartCount.classList.remove('hidden');
            } else {
                cartCount.classList.add('hidden');
            }
        }
    }

    // Favorites Management
    loadFavorites() {
        const favoritesData = localStorage.getItem('favorites');
        if (favoritesData) {
            this.favorites = JSON.parse(favoritesData);
        }
    }

    saveFavorites() {
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }

    toggleFavorite(productId) {
        const index = this.favorites.indexOf(productId);
        if (index > -1) {
            this.favorites.splice(index, 1);
        } else {
            this.favorites.push(productId);
        }
        this.saveFavorites();
        this.renderProducts();
    }

    isFavorite(productId) {
        return this.favorites.includes(productId);
    }

    // Event Bindings
    bindEvents() {
        // Navbar events
        document.getElementById('searchBtn')?.addEventListener('click', () => this.openSearchModal());
        document.getElementById('cartBtn')?.addEventListener('click', () => this.openCartModal());
        document.getElementById('userBtn')?.addEventListener('click', () => this.toggleUserDropdown());
        document.getElementById('logoutBtn')?.addEventListener('click', () => this.logout());
        document.getElementById('mobileMenuBtn')?.addEventListener('click', () => this.toggleMobileMenu());

        // Search modal events
        document.getElementById('closeSearchModal')?.addEventListener('click', () => this.closeSearchModal());
        document.getElementById('searchInput')?.addEventListener('input', (e) => this.handleSearch(e.target.value));

        // Cart modal events
        document.getElementById('closeCartModal')?.addEventListener('click', () => this.closeCartModal());
        document.getElementById('clearCartBtn')?.addEventListener('click', () => this.clearCart());
        document.getElementById('checkoutBtn')?.addEventListener('click', () => this.openCheckoutModal());

        // Checkout modal events
        document.getElementById('closeCheckoutModal')?.addEventListener('click', () => this.closeCheckoutModal());
        document.getElementById('cancelCheckout')?.addEventListener('click', () => this.closeCheckoutModal());
        document.getElementById('checkoutForm')?.addEventListener('submit', (e) => this.handleCheckout(e));

        // Payment method events
        document.querySelectorAll('.payment-method').forEach(method => {
            method.addEventListener('click', () => this.selectPaymentMethod(method));
        });

        // Invoice checkbox event
        document.getElementById('invoiceRequired')?.addEventListener('change', (e) => this.toggleInvoiceFields(e.target.checked));

        // Receipt modal events
        document.getElementById('closeReceiptModal')?.addEventListener('click', () => this.closeReceiptModal());
        document.getElementById('printReceipt')?.addEventListener('click', () => this.printReceipt());
        document.getElementById('downloadReceipt')?.addEventListener('click', () => this.downloadReceipt());

        // Newsletter event
        document.getElementById('newsletterBtn')?.addEventListener('click', (e) => this.handleNewsletter(e));

        // Contact form event
        document.getElementById('contactForm')?.addEventListener('submit', (e) => this.handleContactForm(e));

        // WhatsApp button event
        document.getElementById('whatsappBtn')?.addEventListener('click', () => this.openWhatsApp());

        // Modal backdrop clicks
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.add('hidden');
                }
            });
        });

        // Scroll events
        window.addEventListener('scroll', () => this.handleScroll());
    }

    // Navigation
    toggleUserDropdown() {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) {
            dropdown.classList.toggle('hidden');
        }
    }

    toggleMobileMenu() {
        const mobileNav = document.getElementById('mobileNav');
        if (mobileNav) {
            mobileNav.classList.toggle('hidden');
        }
    }

    handleScroll() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        }
    }

    // Search functionality
    openSearchModal() {
        const modal = document.getElementById('searchModal');
        if (modal) {
            modal.classList.remove('hidden');
            document.getElementById('searchInput').focus();
        }
    }

    closeSearchModal() {
        const modal = document.getElementById('searchModal');
        if (modal) {
            modal.classList.add('hidden');
            document.getElementById('searchInput').value = '';
            this.clearSearchResults();
        }
    }

    handleSearch(query) {
        this.searchQuery = query.toLowerCase().trim();
        
        if (this.searchQuery.length < 3) {
            this.clearSearchResults();
            return;
        }

        const results = PRODUCTS_DATABASE.products.filter(product =>
            product.name.toLowerCase().includes(this.searchQuery) ||
            product.description.toLowerCase().includes(this.searchQuery) ||
            product.category.toLowerCase().includes(this.searchQuery)
        );

        this.renderSearchResults(results);
    }

    renderSearchResults(results) {
        const resultsContainer = document.getElementById('searchResults');
        const emptyContainer = document.getElementById('searchEmpty');
        const noResultsContainer = document.getElementById('searchNoResults');

        if (results.length === 0) {
            resultsContainer.classList.add('hidden');
            emptyContainer.classList.add('hidden');
            noResultsContainer.classList.remove('hidden');
            return;
        }

        resultsContainer.classList.remove('hidden');
        emptyContainer.classList.add('hidden');
        noResultsContainer.classList.add('hidden');

        resultsContainer.innerHTML = results.map(product => `
            <div class="search-result-item" onclick="app.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')}); app.closeSearchModal();">
                <img src="${product.image}" alt="${product.name}" class="search-result-image">
                <div class="search-result-info">
                    <div class="search-result-name">${product.name}</div>
                    <div class="search-result-price">$${product.price.toFixed(2)}</div>
                </div>
            </div>
        `).join('');
    }

    clearSearchResults() {
        const resultsContainer = document.getElementById('searchResults');
        const emptyContainer = document.getElementById('searchEmpty');
        const noResultsContainer = document.getElementById('searchNoResults');

        resultsContainer.classList.add('hidden');
        emptyContainer.classList.remove('hidden');
        noResultsContainer.classList.add('hidden');
    }

    // Categories rendering
    renderCategories() {
        const container = document.getElementById('categoriesGrid');
        if (!container) return;

        container.innerHTML = PRODUCTS_DATABASE.categories.map(category => {
            const productCount = PRODUCTS_DATABASE.products.filter(p => p.category === category.id).length;
            return `
                <div class="category-card" data-category="${category.id}" onclick="app.filterByCategory('${category.id}')">
                    <img src="${category.backgroundImage}" alt="${category.name}" class="category-image">
                    <div class="category-content">
                        <div class="category-icon">
                            <i class="${category.icon}"></i>
                        </div>
                        <h3 class="category-name">${category.name}</h3>
                        <p class="category-description">${category.description}</p>
                        <div class="category-count">${productCount} productos</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    filterByCategory(categoryId) {
        this.currentCategory = categoryId;
        this.renderProducts();
        
        // Scroll to products section
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }

    // Products rendering
    renderProducts() {
        const container = document.getElementById('productsGrid');
        const description = document.getElementById('productsDescription');
        const count = document.getElementById('productsCount');
        
        if (!container) return;

        let products = PRODUCTS_DATABASE.products;

        // Filter by category if selected
        if (this.currentCategory) {
            products = products.filter(p => p.category === this.currentCategory);
            const category = PRODUCTS_DATABASE.categories.find(c => c.id === this.currentCategory);
            if (description) description.textContent = `Productos de la categoría ${category.name}`;
        } else {
            if (description) description.textContent = 'Descubre nuestra amplia selección de productos para el hogar';
        }

        // Filter by search query if exists
        if (this.searchQuery) {
            products = products.filter(product =>
                product.name.toLowerCase().includes(this.searchQuery) ||
                product.description.toLowerCase().includes(this.searchQuery)
            );
        }

        // Update count
        if (count) {
            count.textContent = `${products.length} productos encontrados`;
            count.classList.remove('hidden');
        }

        // Show/hide no products message
        const noProducts = document.getElementById('noProducts');
        if (products.length === 0) {
            container.innerHTML = '';
            if (noProducts) noProducts.classList.remove('hidden');
            return;
        }

        if (noProducts) noProducts.classList.add('hidden');

        // Render products
        container.innerHTML = products.map(product => {
            const isFavorited = this.isFavorite(product.id);
            const discountPercent = product.discount ? Math.round(product.discount) : 0;
            
            return `
                <div class="product-card">
                    ${discountPercent > 0 ? `<div class="product-badge">-${discountPercent}%</div>` : ''}
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-features">
                            ${product.features ? product.features.slice(0, 3).map(feature => `<span class="feature-tag">${feature}</span>`).join('') : ''}
                        </div>
                        <div class="product-price">
                            <span class="current-price">$${product.price.toFixed(2)}</span>
                            ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                        </div>
                        <div class="product-rating">
                            <div class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</div>
                            <span class="rating-text">${product.rating} (${product.reviews} reseñas)</span>
                        </div>
                        <div class="product-stock">
                            <span class="stock-indicator ${product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-of-stock'}">
                                ${product.stock > 10 ? 'En Stock' : product.stock > 0 ? 'Pocas unidades' : 'Agotado'}
                            </span>
                        </div>
                        <div class="product-actions">
                            <button class="add-to-cart" onclick="app.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                                <i class="fas fa-shopping-cart"></i>
                                Agregar al Carrito
                            </button>
                            <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" onclick="app.toggleFavorite('${product.id}')">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Offers rendering
    renderOffers() {
        const container = document.getElementById('offersGrid');
        if (!container) return;

        container.innerHTML = SPECIAL_OFFERS.map(offer => `
            <div class="offer-card" data-category="${offer.category}" onclick="app.viewOffer('${offer.id}')">
                <div class="offer-image-container">
                    <img src="${offer.image}" alt="${offer.title}" class="offer-image">
                    <div class="offer-badge">${offer.badge}</div>
                    <div class="offer-discount-badge">-${offer.discount}%</div>
                    <div class="offer-overlay">
                        <div class="offer-icon">
                            <i class="${offer.icon}"></i>
                        </div>
                    </div>
                </div>
                <div class="offer-content">
                    <h3 class="offer-title">${offer.title}</h3>
                    <p class="offer-description">${offer.description}</p>
                    <div class="offer-details">
                        <div class="offer-discount">-${offer.discount}%</div>
                        <div class="offer-valid">Válido hasta ${new Date(offer.validUntil).toLocaleDateString()}</div>
                    </div>
                    <button class="offer-cta">
                        <i class="fas fa-shopping-cart"></i>
                        Ver Oferta
                    </button>
                </div>
            </div>
        `).join('');
    }

    viewOffer(offerId) {
        const offer = SPECIAL_OFFERS.find(o => o.id === offerId);
        if (offer) {
            // Filter products by offer
            const offerProducts = PRODUCTS_DATABASE.products.filter(p => offer.products.includes(p.id));
            
            Swal.fire({
                title: offer.title,
                text: offer.description,
                imageUrl: offer.image,
                imageWidth: 400,
                imageHeight: 200,
                showCancelButton: true,
                confirmButtonText: 'Ver Productos',
                cancelButtonText: 'Cerrar'
            }).then((result) => {
                if (result.isConfirmed) {
                    // Show offer products
                    this.showOfferProducts(offerProducts);
                }
            });
        }
    }

    showOfferProducts(products) {
        // Create a temporary modal to show offer products
        const modalContent = `
            <div class="offer-products-modal">
                <h3>Productos en Oferta</h3>
                <div class="offer-products-grid">
                    ${products.map(product => `
                        <div class="offer-product-item">
                            <img src="${product.image}" alt="${product.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
                            <div>
                                <h4>${product.name}</h4>
                                <p>$${product.price.toFixed(2)}</p>
                                <button onclick="app.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})" class="btn btn-primary btn-sm">Agregar</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        Swal.fire({
            html: modalContent,
            width: 600,
            showConfirmButton: false,
            showCloseButton: true
        });
    }

    // Cart modal
    openCartModal() {
        const modal = document.getElementById('cartModal');
        if (modal) {
            modal.classList.remove('hidden');
            this.renderCart();
        }
    }

    closeCartModal() {
        const modal = document.getElementById('cartModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    renderCart() {
        const container = document.getElementById('cartItems');
        const emptyContainer = document.getElementById('cartEmpty');
        const footerContainer = document.getElementById('cartFooter');
        const totalAmount = document.getElementById('cartTotalAmount');

        if (!container) return;

        if (this.cart.length === 0) {
            container.innerHTML = '';
            if (emptyContainer) emptyContainer.classList.remove('hidden');
            if (footerContainer) footerContainer.classList.add('hidden');
            return;
        }

        if (emptyContainer) emptyContainer.classList.add('hidden');
        if (footerContainer) footerContainer.classList.remove('hidden');

        container.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="app.updateCartItemQuantity('${item.id}', ${item.quantity - 1})">-</button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="app.updateCartItemQuantity('${item.id}', parseInt(this.value))">
                        <button class="quantity-btn" onclick="app.updateCartItemQuantity('${item.id}', ${item.quantity + 1})">+</button>
                        <button class="remove-item" onclick="app.removeFromCart('${item.id}')">Eliminar</button>
                    </div>
                </div>
            </div>
        `).join('');

        if (totalAmount) {
            totalAmount.textContent = `$${this.getCartTotal().toFixed(2)}`;
        }
    }

    // Checkout functionality
    openCheckoutModal() {
        if (this.cart.length === 0) {
            Swal.fire({
                title: 'Carrito vacío',
                text: 'Agrega productos al carrito antes de proceder al pago',
                icon: 'warning'
            });
            return;
        }

        const modal = document.getElementById('checkoutModal');
        if (modal) {
            modal.classList.remove('hidden');
            this.renderCheckoutItems();
            this.generateQRCode();
        }
    }

    closeCheckoutModal() {
        const modal = document.getElementById('checkoutModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    renderCheckoutItems() {
        const container = document.getElementById('checkoutItems');
        const totalAmount = document.getElementById('checkoutTotalAmount');

        if (!container) return;

        container.innerHTML = this.cart.map(item => `
            <div class="checkout-item">
                <img src="${item.image}" alt="${item.name}" class="checkout-item-image">
                <div class="checkout-item-info">
                    <div class="checkout-item-name">${item.name}</div>
                    <div class="checkout-item-quantity">Cantidad: ${item.quantity}</div>
                </div>
                <div class="checkout-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
        `).join('');

        if (totalAmount) {
            totalAmount.textContent = `$${this.getCartTotal().toFixed(2)}`;
        }
    }

    selectPaymentMethod(methodElement) {
        // Remove active class from all methods
        document.querySelectorAll('.payment-method').forEach(method => {
            method.classList.remove('active');
            method.querySelector('.radio-btn').classList.remove('active');
        });

        // Add active class to selected method
        methodElement.classList.add('active');
        methodElement.querySelector('.radio-btn').classList.add('active');

        // Show/hide payment info sections
        const method = methodElement.dataset.method;
        document.querySelectorAll('.payment-info').forEach(info => {
            info.classList.add('hidden');
        });

        if (method === 'qr') {
            document.getElementById('qrPayment')?.classList.remove('hidden');
            document.getElementById('qrAmount').textContent = `Total: $${this.getCartTotal().toFixed(2)}`;
        } else if (method === 'tigo_money') {
            document.getElementById('tigoPayment')?.classList.remove('hidden');
            document.getElementById('tigoAmount').textContent = `$${this.getCartTotal().toFixed(2)}`;
        }
    }

    generateQRCode() {
        const canvas = document.getElementById('qrCanvas');
        if (canvas && typeof QRCode !== 'undefined') {
            const qrData = `Pago Pedidos Express - Total: $${this.getCartTotal().toFixed(2)} - ${new Date().toISOString()}`;
            QRCode.toCanvas(canvas, qrData, {
                width: 200,
                height: 200,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF'
                }
            });
        }
    }

    toggleInvoiceFields(show) {
        const fields = document.getElementById('invoiceFields');
        if (fields) {
            if (show) {
                fields.classList.remove('hidden');
            } else {
                fields.classList.add('hidden');
            }
        }
    }

    handleCheckout(e) {
        e.preventDefault();

        // Validate required fields
        const name = document.getElementById('customerName').value.trim();
        const email = document.getElementById('customerEmail').value.trim();
        const phone = document.getElementById('customerPhone').value.trim();
        const address = document.getElementById('customerAddress').value.trim();
        const invoiceRequired = document.getElementById('invoiceRequired').checked;
        const nit = document.getElementById('customerNIT')?.value.trim();
        const businessName = document.getElementById('customerBusinessName')?.value.trim();

        if (!name || !email || !phone || !address) {
            Swal.fire({
                title: 'Campos obligatorios',
                text: 'Por favor completa todos los campos marcados con *',
                icon: 'warning'
            });
            return;
        }

        if (invoiceRequired && (!nit || !businessName)) {
            Swal.fire({
                title: 'Datos de facturación',
                text: 'Por favor completa los datos de facturación',
                icon: 'warning'
            });
            return;
        }

        // Show loading
        const submitBtn = document.getElementById('confirmOrder');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        btnText.classList.add('hidden');
        btnLoading.classList.remove('hidden');
        submitBtn.disabled = true;

        // Simulate order processing
        setTimeout(() => {
            this.processOrder({
                name,
                email,
                phone,
                address,
                invoiceRequired,
                nit,
                businessName,
                items: this.cart,
                total: this.getCartTotal()
            });

            btnText.classList.remove('hidden');
            btnLoading.classList.add('hidden');
            submitBtn.disabled = false;
        }, 2000);
    }

    processOrder(orderData) {
        // Generate order ID
        const orderId = 'PE-' + Date.now();
        
        // Save order to localStorage
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const order = {
            id: orderId,
            ...orderData,
            date: new Date().toISOString(),
            status: 'pending'
        };
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));

        // Clear cart
        this.clearCart();
        
        // Close checkout modal
        this.closeCheckoutModal();

        // Show success message
        Swal.fire({
            title: '¡Pedido confirmado!',
            text: `Tu pedido ${orderId} ha sido procesado exitosamente`,
            icon: 'success',
            confirmButtonText: 'Ver Comprobante'
        }).then((result) => {
            if (result.isConfirmed) {
                this.showReceipt(order);
            }
        });
    }

    showReceipt(order) {
        const modal = document.getElementById('receiptModal');
        const content = document.getElementById('receiptContent');
        
        if (!modal || !content) return;

        content.innerHTML = `
            <div class="receipt">
                <div class="receipt-header">
                    <h2>Pedidos Express</h2>
                    <p>Tu hogar, nuestro compromiso</p>
                    <p>Av. Principal Satélite Norte, Local #45</p>
                    <p>Santa Cruz, Bolivia</p>
                    <p>Tel: +591 76543210</p>
                </div>
                
                <div class="receipt-order-info">
                    <h3>Comprobante de Compra</h3>
                    <p><strong>Pedido:</strong> ${order.id}</p>
                    <p><strong>Fecha:</strong> ${new Date(order.date).toLocaleString()}</p>
                    <p><strong>Cliente:</strong> ${order.name}</p>
                    <p><strong>Email:</strong> ${order.email}</p>
                    <p><strong>Teléfono:</strong> ${order.phone}</p>
                    <p><strong>Dirección:</strong> ${order.address}</p>
                </div>

                <div class="receipt-items">
                    <h3>Productos</h3>
                    ${order.items.map(item => `
                        <div class="receipt-item">
                            <span>${item.name} x${item.quantity}</span>
                            <span>$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>

                <div class="receipt-total">
                    <p><strong>Total: $${order.total.toFixed(2)}</strong></p>
                </div>

                ${order.invoiceRequired ? `
                    <div class="receipt-invoice">
                        <h3>Datos de Facturación</h3>
                        <p><strong>NIT/CI:</strong> ${order.nit}</p>
                        <p><strong>Razón Social:</strong> ${order.businessName}</p>
                    </div>
                ` : ''}

                <div class="receipt-footer">
                    <p>¡Gracias por tu compra!</p>
                    <p>Te contactaremos pronto para coordinar la entrega</p>
                </div>
            </div>
        `;

        modal.classList.remove('hidden');
    }

    closeReceiptModal() {
        const modal = document.getElementById('receiptModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    printReceipt() {
        const receiptContent = document.getElementById('receiptContent').innerHTML;
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>Comprobante de Compra - Pedidos Express</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 20px; }
                        .receipt { max-width: 400px; margin: 0 auto; }
                        .receipt-header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 20px; }
                        .receipt-item { display: flex; justify-content: space-between; margin-bottom: 5px; }
                        .receipt-total { border-top: 2px solid #000; padding-top: 10px; margin-top: 20px; text-align: right; }
                        .receipt-footer { text-align: center; margin-top: 20px; font-style: italic; }
                    </style>
                </head>
                <body>
                    ${receiptContent}
                </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();
    }

    downloadReceipt() {
        const receiptContent = document.getElementById('receiptContent').innerHTML;
        const blob = new Blob([`
            <html>
                <head>
                    <title>Comprobante de Compra - Pedidos Express</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 20px; }
                        .receipt { max-width: 400px; margin: 0 auto; }
                        .receipt-header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 20px; }
                        .receipt-item { display: flex; justify-content: space-between; margin-bottom: 5px; }
                        .receipt-total { border-top: 2px solid #000; padding-top: 10px; margin-top: 20px; text-align: right; }
                        .receipt-footer { text-align: center; margin-top: 20px; font-style: italic; }
                    </style>
                </head>
                <body>
                    ${receiptContent}
                </body>
            </html>
        `], { type: 'text/html' });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `comprobante-pedidos-express-${Date.now()}.html`;
        a.click();
        URL.revokeObjectURL(url);
    }

    // Newsletter
    handleNewsletter(e) {
        e.preventDefault();
        
        const email = document.getElementById('newsletterEmail').value.trim();
        if (!email) {
            Swal.fire({
                title: 'Email requerido',
                text: 'Por favor ingresa tu email',
                icon: 'warning'
            });
            return;
        }

        if (!this.isValidEmail(email)) {
            Swal.fire({
                title: 'Email inválido',
                text: 'Por favor ingresa un email válido',
                icon: 'warning'
            });
            return;
        }

        // Save newsletter subscription
        const subscriptions = JSON.parse(localStorage.getItem('newsletterSubscriptions') || '[]');
        if (!subscriptions.includes(email)) {
            subscriptions.push(email);
            localStorage.setItem('newsletterSubscriptions', JSON.stringify(subscriptions));
        }

        document.getElementById('newsletterEmail').value = '';

        Swal.fire({
            title: '¡Suscrito!',
            text: 'Te has suscrito exitosamente a nuestro newsletter',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false
        });
    }

    // Contact form
    handleContactForm(e) {
        e.preventDefault();
        
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        if (!name || !email || !message) {
            Swal.fire({
                title: 'Campos obligatorios',
                text: 'Por favor completa todos los campos',
                icon: 'warning'
            });
            return;
        }

        if (!this.isValidEmail(email)) {
            Swal.fire({
                title: 'Email inválido',
                text: 'Por favor ingresa un email válido',
                icon: 'warning'
            });
            return;
        }

        // Save contact message
        const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        messages.push({
            name,
            email,
            message,
            date: new Date().toISOString()
        });
        localStorage.setItem('contactMessages', JSON.stringify(messages));

        // Reset form
        document.getElementById('contactForm').reset();

        Swal.fire({
            title: '¡Mensaje enviado!',
            text: 'Hemos recibido tu mensaje y te contactaremos pronto',
            icon: 'success',
            timer: 3000,
            showConfirmButton: false
        });
    }

    // WhatsApp
    openWhatsApp() {
        const phoneNumber = '59176543210';
        const message = 'Hola! Me interesa conocer más sobre Pedidos Express';
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    }

    // Utility functions
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    setCurrentYear() {
        const yearElement = document.getElementById('currentYear');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }
}

// Global functions
function scrollToSection(sectionId) {
    document.querySelector(sectionId).scrollIntoView({ behavior: 'smooth' });
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize if not on auth page
    if (!window.location.pathname.includes('auth.html')) {
        window.app = new PedidosExpressApp();
    }
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PedidosExpressApp;
}
