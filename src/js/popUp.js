const openBtn = document.getElementById('openPopup');
const popupContainer = document.getElementById('popupContainer');

// Klik tombol => tampilkan pop-up
openBtn.addEventListener('click', () => {
    popupContainer.classList.remove('hidden');
    popupContainer.classList.add('flex');
});

// Klik area luar (overlay) => sembunyikan pop-up juga
popupContainer.addEventListener('click', (e) => {
    if (e.target === popupContainer) {
        popupContainer.classList.add('hidden');
    }
});
