$(document).ready(function() {
    // Smooth scrolling for menu links
    $('a[href^="#"]').on('click', function(event) {
        event.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 60
            }, 1000);
        }
    });

    // Gallery image click to enlarge
    $('.gallery-img').on('click', function() {
        $(this).toggleClass('scale-110');
    });
});