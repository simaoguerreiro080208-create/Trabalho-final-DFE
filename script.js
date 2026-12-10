$(document).ready(function () {
    // 1. Reduzir navbar ao fazer scroll
    $(window).scroll(function () {
        if ($(this).scrollTop() > 30) {
            $('.navbar-alucarro').addClass('scrolled');
        } else {
            $('.navbar-alucarro').removeClass('scrolled');
        }
    });

    // 2. Abrir dropdown ao passar o rato no computador (> 991px)
    $('.navbar-alucarro .dropdown').hover(
        function () {
            if ($(window).width() > 991) {
                $(this).find('.dropdown-toggle').dropdown('show');
            }
        },
        function () {
            if ($(window).width() > 991) {
                $(this).find('.dropdown-toggle').dropdown('hide');
            }
        }
    );

    // 3. Fechar menu mobile ao clicar num link
    $('.navbar-alucarro .nav-link:not(.dropdown-toggle), .navbar-alucarro .dropdown-item').click(function () {
        if ($(window).width() <= 991) {
            $('#navbarAluCarro').collapse('hide');
        }
    });
});
