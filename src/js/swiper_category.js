var swiper = new Swiper('.special-needs-children-category-card', {
    slidesPerView: 4, // Jumlah slide default yang tampil
    direction: 'horizontal',
    spaceBetween: 16,
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        type: 'bullets',
    },
    breakpoints: {
        // Ukuran layar >= 300px
        300: {
            slidesPerView: 1,
            spaceBetween: 16,
        },
        640: {
            slidesPerView: 1,
            spaceBetween: 16,
        },
        768: {
            slidesPerView: 2.5,
            spaceBetween: 16,
        },
        1024: {
            slidesPerView: 3.5,
            spaceBetween: 16,
        },

        1280: {
            slidesPerView: 4,
            spaceBetween: 16,
        }

    }
});
