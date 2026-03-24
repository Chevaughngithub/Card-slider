const swiper = new Swiper('.slider-wrapper', {
    loop: true, //endless looping of cards
    grabCursor:true, // makes it so u can click and drag the cards if you dont want tuse the arrows
    spaceBetween: 50,// space between cards

    // dots logic: makes dot appear and makes them clickable and also look smaller when they arent highlighted
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },

    // makes the arrows go in the proper direction (switched to insentivise using the dragging feature and dots feature)
    navigation: {
        nextEl: '.swiper-button-prev',
        prevEl: '.swiper-button-next',
    },

    //  Breakpoints that controls how many cards are shown based on screen width
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        680: {
            slidesPerView: 2
        },
        1200: {
            slidesPerView: 3
        },
    }
    
});