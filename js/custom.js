AOS.init();

$(document).ready(function(){
       $('.attraction-owl').owlCarousel({
                loop:true,
                margin:25,
                dots:true,
                nav:true,
                autoplay:false,
                autoplayTimeout:4000,
                autoplayHoverPause:true,
                slideBy: 1,      // Scroll 1 item at a time
  dotsEach: 1 ,
                responsive:{
                    0:{
                        items:1
                    },
                    767:{
                        items:2
                    },
                    991:{
                        items:2
                    },
                    1000:{
                        items:3.5
                    }
                }
            })

           $('.blog-owl').owlCarousel({
                loop:true,
                margin:25,
                dots:true,
                nav:true,
                autoplay:false,
                autoplayTimeout:4000,
                autoplayHoverPause:true,
                slideBy: 1,      // Scroll 1 item at a time
               dotsEach: 1 ,
                responsive:{
                    0:{
                        items:1
                    },
                    767:{
                        items:1
                    },
                    991:{
                        items:1
                    },
                    1000:{
                        items:1.3
                    }
                }
            })
                       $('.hero-owl').owlCarousel({
                loop:true,
                margin:25,
                dots:false,
                nav:false,
                autoplay:false,
                autoplayTimeout:4000,
                autoplayHoverPause:true,
                slideBy: 1,      // Scroll 1 item at a time
               dotsEach: 1 ,
                responsive:{
                    0:{
                        items:1
                    },
                    767:{
                        items:1
                    },
                    991:{
                        items:1
                    },
                    1000:{
                        items:1
                    }
                }
            })
            $('.testi-owl').owlCarousel({
                loop:true,
                margin:25,
                dots:true,
                nav:false,
                autoplay:false,
                autoplayTimeout:4000,
                autoplayHoverPause:true,
                slideBy: 1,      // Scroll 1 item at a time
               dotsEach: 1 ,
                responsive:{
                    0:{
                        items:1
                    },
                    767:{
                        items:1
                    },
                    991:{
                        items:1
                    },
                    1000:{
                        items:1
                    }
                }
            })
    });
$(document).ready(function(){
  $(".menu-toggle").click(function(){
     $(".menu-main").addClass("menu-active");
  });
   $(".close-btn-menu").click(function(){
     $(".menu-main").removeClass("menu-active");
  });
});
$(document).ready(function(){
  $(".close").click(function(){
     $(".modal").addClass("hide");
  });
    $(".modal").click(function(){
     $(".modal").addClass("hide");
  });
});
$(document).ready(function(){
  $(".search").click(function(){
     $(".searchform").toggleClass("open");
  });

});


/********pop up img */
lightbox.option({
    'resizeDuration': 200,
    'wrapAround': true
  })
  