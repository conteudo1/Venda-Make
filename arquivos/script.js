// Seleção de elementos do DOM
const cartToggle = document.getElementById('cart-toggle');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');

let cart = [];

// Abrir e fechar carrinho
cartToggle.addEventListener('click', () => cartSidebar.classList.add('open'));
closeCart.addEventListener('click', () => cartSidebar.classList.remove('open'));

// Adicionar produto ao carrinho
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const name = e.target.getAttribute('data-name');
        const price = parseFloat(e.target.getAttribute('data-price'));
        
        addItemToCart(name, price);
        cartSidebar.classList.add('open'); // Abre o carrinho automaticamente ao adicionar
    });
});

function addItemToCart(name, price) {
    // Verifica se o item já está no carrinho
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    
    updateCartUI();
}

// Atualizar a interface do carrinho
function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Seu carrinho está vazio.</p>';
        cartCount.innerText = '0';
        cartTotal.innerText = 'R$ 0,00';
        return;
    }
    
    let totalItems = 0;
    let totalPrice = 0;
    
    cart.forEach(item => {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;
        
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div>
                <strong>${item.name}</strong> <br>
                <small>Qtd: ${item.quantity}</small>
            </div>
            <span>R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
        `;
        cartItemsContainer.appendChild(itemElement);
    });
    
    cartCount.innerText = totalItems;
    cartTotal.innerText = `R$ ${totalPrice.toFixed(2).replace('.', ',')}`;
}