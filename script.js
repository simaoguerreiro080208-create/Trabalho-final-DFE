$(document).ready(function () {
    // 1. Reduzir navbar ao fazer scroll
    $(window).scroll(function () {
        if ($(this).scrollTop() > 30) {
            $('.navbar-alucarro').addClass('scrolled');
        } else {
            $('.navbar-alucarro').removeClass('scrolled');
        }
    });

    // 2. Fechar menu mobile ao clicar num link final
    $('.navbar-alucarro .nav-link:not(.dropdown-toggle), .navbar-alucarro .dropdown-item').click(function () {
        if ($(window).width() <= 991) {
            $('#navbarAluCarro').collapse('hide');
        }
    });
});

