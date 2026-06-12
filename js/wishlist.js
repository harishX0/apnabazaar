/**
 * Wishlist Management using LocalStorage
 */

function getWishlist() {
    return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

function toggleWishlist(productId) {
    let wishlist = getWishlist();
    const index = wishlist.findIndex(item => item.id === productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast("Removed from wishlist", "error");
    } else {
        const product = products.find(p => p.id === productId);
        if (product) {
            wishlist.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image
            });
            showToast("Added to wishlist!");
        }
    }
    
    saveWishlist(wishlist);
    // If on wishlist page, re-render
    if (typeof renderWishlistItems === 'function') renderWishlistItems();
}

window.toggleWishlist = toggleWishlist;
window.getWishlist = getWishlist;
