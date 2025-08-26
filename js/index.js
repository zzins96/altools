$(function () {
    $('.footer2-right').click(function () {
        $('.footer2-right ul').toggle()
    })

    $(function () {
        $('.stop').click(function () {
            $('.stop').hide();
            $('.play').show();
            swiper1.autoplay.stop();
        });

        $('.play').click(function () {
            $('.play').hide();
            $('.stop').show();
            swiper1.autoplay.start();
        });
    });
})