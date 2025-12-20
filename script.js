// Menu mobile toggle
document.querySelector('.menu-toggle').addEventListener('click', function() {
    document.querySelector('nav').classList.toggle('active');
});

// Gestion de la barre de recherche
document.getElementById('search-toggle').addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('.search-box').classList.toggle('active');
});

// Gestion du panier
const cartToggle = document.getElementById('cart-toggle');
const cartSidebar = document.querySelector('.cart-sidebar');
const closeCart = document.querySelector('.close-cart');
const overlay = document.querySelector('.overlay');
const cartCount = document.querySelector('.cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartItems = document.querySelector('.cart-items');
const checkoutBtn = document.querySelector('.checkout-btn');

// Gestion du paiement
const paymentModal = document.querySelector('.payment-modal');
const closePayment = document.querySelector('.close-payment');
const paymentOptions = document.querySelectorAll('.payment-option');
const cardDetails = document.querySelector('.card-details');
const confirmPayment = document.querySelector('.confirm-payment');
const successModal = document.querySelector('.success-modal');
const closeSuccess = document.getElementById('close-success');

let cart = [];
let totalPrice = 0;
let selectedPaymentMethod = '';

cartToggle.addEventListener('click', function(e) {
    e.preventDefault();
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
});

closeCart.addEventListener('click', function() {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
});

overlay.addEventListener('click', function() {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
    paymentModal.classList.remove('active');
    successModal.classList.remove('active');
});

// Ajout au panier
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        const name = this.getAttribute('data-name');
        const price = parseFloat(this.getAttribute('data-price'));
        const image = this.getAttribute('data-image');
        
        // Animation du bouton
        this.textContent = 'Ajouté !';
        this.style.backgroundColor = '#28a745';
        
        setTimeout(() => {
            this.textContent = 'Ajouter au panier';
            this.style.backgroundColor = '';
        }, 2000);
        
        // Ajouter au panier
        addToCart(id, name, price, image);
    });
});

function addToCart(id, name, price, image) {
    // Vérifier si le produit est déjà dans le panier
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id,
            name,
            price,
            image,
            quantity: 1
        });
    }
    
    updateCart();
}

function updateCart() {
    // Mettre à jour le compteur
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Mettre à jour le total
    totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = totalPrice.toFixed(2) + '€';
    
    // Mettre à jour l'affichage des articles
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Votre panier est vide</p>';
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${item.price.toFixed(2)}€ x ${item.quantity}</div>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }
}

// Processus de commande
checkoutBtn.addEventListener('click', function() {
    if (cart.length === 0) {
        alert('Votre panier est vide !');
    } else {
        // Fermer le panier et ouvrir le modal de paiement
        cartSidebar.classList.remove('active');
        paymentModal.classList.add('active');
    }
});

// Sélection du moyen de paiement
paymentOptions.forEach(option => {
    option.addEventListener('click', function() {
        // Désélectionner toutes les options
        paymentOptions.forEach(opt => {
            opt.classList.remove('selected');
            opt.querySelector('input').checked = false;
        });
        
        // Sélectionner l'option cliquée
        this.classList.add('selected');
        this.querySelector('input').checked = true;
        selectedPaymentMethod = this.getAttribute('data-method');
        
        // Afficher les détails de la carte si nécessaire
        if (selectedPaymentMethod === 'card') {
            cardDetails.classList.add('active');
        } else {
            cardDetails.classList.remove('active');
        }
    });
});

// Validation du paiement
confirmPayment.addEventListener('click', function() {
    if (!selectedPaymentMethod) {
        alert('Veuillez sélectionner un moyen de paiement');
        return;
    }
    
    if (selectedPaymentMethod === 'card') {
        const cardNumber = document.getElementById('card-number').value;
        const cardExpiry = document.getElementById('card-expiry').value;
        const cardCvc = document.getElementById('card-cvc').value;
        const cardName = document.getElementById('card-name').value;
        
        if (!cardNumber || !cardExpiry || !cardCvc || !cardName) {
            alert('Veuillez remplir tous les champs de la carte bancaire');
            return;
        }
        
        // Validation basique de la carte
        if (cardNumber.replace(/\s/g, '').length !== 16) {
            alert('Le numéro de carte doit contenir 16 chiffres');
            return;
        }
        
        if (!cardExpiry.match(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/)) {
            alert('Format de date d\'expiration invalide (MM/AA)');
            return;
        }
        
        if (cardCvc.length !== 3) {
            alert('Le CVC doit contenir 3 chiffres');
            return;
        }
    }
    
    // Simulation de traitement du paiement
    paymentModal.classList.remove('active');
    successModal.classList.add('active');
    
    // Réinitialiser le panier
    cart = [];
    updateCart();
    
    // Réinitialiser le formulaire de paiement
    paymentOptions.forEach(opt => {
        opt.classList.remove('selected');
        opt.querySelector('input').checked = false;
    });
    cardDetails.classList.remove('active');
    document.getElementById('card-number').value = '';
    document.getElementById('card-expiry').value = '';
    document.getElementById('card-cvc').value = '';
    document.getElementById('card-name').value = '';
    selectedPaymentMethod = '';
});

// Fermer le modal de paiement
closePayment.addEventListener('click', function() {
    paymentModal.classList.remove('active');
});

// Fermer le modal de succès
closeSuccess.addEventListener('click', function() {
    successModal.classList.remove('active');
    overlay.classList.remove('active');
});

// Animation des cartes au défilement
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer pour les cartes de catégories et produits
document.querySelectorAll('.category-card, .product-card').forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Animation du titre de section
document.querySelectorAll('.section-title').forEach(title => {
    title.style.opacity = 0;
    title.style.transform = 'translateY(20px)';
    title.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(title);
});

// Gestion des formulaires
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
    this.reset();
});

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Connexion réussie ! Redirection vers votre compte...');
    this.reset();
});

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Compte créé avec succès ! Un email de confirmation vous a été envoyé.');
    this.reset();
});

document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Merci de vous être abonné à notre newsletter !');
    this.reset();
});

// Fermer le menu mobile lorsqu'on clique sur un lien
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelector('nav').classList.remove('active');
    });
});

// Boutons "Voir plus" des collections
document.querySelectorAll('.see-more').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Smooth scrolling pour les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Fermer la barre de recherche en cliquant à l'extérieur
document.addEventListener('click', function(e) {
    if (!e.target.closest('.search-container')) {
        document.querySelector('.search-box').classList.remove('active');
    }
});

// Formatage automatique des champs de carte
document.getElementById('card-number').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\s/g, '');
    if (value.length > 0) {
        value = value.match(new RegExp('.{1,4}', 'g')).join(' ');
    }
    e.target.value = value;
});

document.getElementById('card-expiry').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
});