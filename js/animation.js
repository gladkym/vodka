'use strict';
var isIe = window.navigator.userAgent.toLocaleLowerCase().match(/trident|msie/g)

var $vw = window.innerWidth;
var $vh = window.innerWidth;

!function () {
    if ($vw > 1366) {
        SmoothScroll({ stepSize: 60, animationTime: 900 });
    }
    if ($vw <= 1366) {
        SmoothScroll({ stepSize: 60, animationTime: 300 });
    }
}();

$(document).ready(function () {

    setTimeout(function () {
        // preloaderForm()
    }, 2400);

    function preloaderFormCond() {
        var data = {};
        var form = $('#preloader .form');
        form.stop().fadeIn();

        form.find('input').on('input', function (e) {
            form.find('input').each(function (index, item) {
                data[$(item).attr('name')] = +item.value;
            });

            var val = e.target.value;

            if(val.length === 2 && e.target.name !== 'year') {
                $(e.target).next().focus();
            }
        })

        form.on('submit', function (e) {
            e.preventDefault();

            if (data.day !== 0 && data.month !== 0 && data.year !== 0) {
                if (new Date().getFullYear() - data.year >= 18) {
                    $('#preloader').stop().fadeOut();
                    form.stop().fadeOut();
                    setTimeout(function () {
                        showStartPage()
                        $('body').removeClass('js-noscroll');
                    }, 500);
                    form.find('p').stop().fadeOut();
                } else {
                    form.find('p').stop().fadeIn();
                }
            }
        });

    }
    function preloaderForm() {
        window.scrollTo(0,0);
        preloaderFormCond();
    }
    function showStartPage() {
        var startPage = $('#start');
        var tl = new gsap.timeline({ delay: 0.4 });
        tl.to(startPage.find('.dop'), 0.8, { opacity: 1 });
        tl.fromTo(startPage.find('.zavod'), 1, { y: -200, opacity: 0 }, { y: 0, opacity: 1 }, '-=1');
        tl.fromTo(startPage.find('.dop-1'), 1, { x: -200, rotate: '-180deg', opacity: 0 }, { x: 0, rotate: '0deg', opacity: 1 }, '-=1');
        tl.fromTo(startPage.find('.dop-2'), 1, { x: 200, rotate: '180deg', opacity: 0 }, { x: 0, rotate: '0deg', opacity: 1 }, '-=1');
        tl.fromTo(startPage.find('.inline > div:first-child'), 1, { rotate: '90deg', opacity: 0 }, { rotate: '0deg', opacity: 1 }, '-=1');
        tl.fromTo(startPage.find('.made .made-2'), 1, { x: 400, opacity: 0 }, { x: 0, opacity: 1 }, '-=1');
        tl.fromTo(startPage.find('.made .made-3'), 1, { x: -400, opacity: 0 }, { x: 0, opacity: 1 }, '-=1');
        tl.fromTo(startPage.find('.made .made-1'), 1, { rotate: '-70deg', opacity: 0 }, { rotate: '0deg', opacity: 1 }, '-=1');
    }

    // Without preloader
    $('body').removeClass('js-noscroll');
    showStartPage();

    function hamburgerAnimate() {
        var menu = $('.header .nav');
        var header = $('.header');

        $('.hamburger').on('click', function (e) {
            e.preventDefault();

            header.toggleClass('js-open');
            if (header.hasClass('js-open')) {
                menu.fadeIn(200);
            } else {
                menu.fadeOut(200);
            }
        });
    }
    hamburgerAnimate();

    // Sections animation
    !function () {
        if ($vw <= 1024) return;

        var controller = new ScrollMagic.Controller();

        function _Start() {
            var __ = $('#start');
            var __centered = __.find('.centered');
            var __boutle = $('#bottle');
            var __boutleStroke = __boutle.find('.stroke');
            var __boutleImg = __boutle.find('img');

            var tl = new TimelineMax();
            tl.to(__centered, 1, { scale: 0.6, y: 40, opacity: 0 });

            new ScrollMagic.Scene({
                triggerElement: '.wrapper',
                triggerHook: 0,
                duration: '50%'
            }).setPin('section.start .boutle').setTween(tl).addTo(controller);

        }
        _Start();

        function _Bottle() {
            var bottle = $('#bottle');
            var bottleStroke = bottle.find('.stroke');
            var bottleImage = bottle.find('img');
            var aboutTop = $('#about').offset().top;

            var startToAbout = gsap.timeline();
            startToAbout.to(bottle, 1, { opacity: 1, delay: 0.5 })
            startToAbout.to(bottle, 1, {
                y: (aboutTop + 500),
                left: 'calc(100vw - 300px)',
                width: 400
            });

            new ScrollMagic.Scene({
                triggerElement: '#start',
                triggerHook: .2,
                duration: '100%'
            }).setTween(startToAbout).addTo(controller);

            var aboutToCollection = gsap.timeline();
            aboutToCollection.to(bottle, 1, {
                top: 500
            })

            new ScrollMagic.Scene({
                triggerElement: '#about',
                triggerHook: 0,
                duration: '100%'
            }).setTween(aboutToCollection).addTo(controller);
        }
        _Bottle();

        function _PageContents() {
            var pages = $('section.page');

            pages.toArray().forEach(function (page, i) {
                var content = $(page).find('.animated');

                var showContent = gsap.timeline();
                showContent.fromTo(content, 0.6, { opacity: 0, y: 100 }, { opacity: 1, y: 0 });

                var hideContent = gsap.timeline();
                hideContent.to(content, 0.6, { opacity: 0, y: -100 });

                new ScrollMagic.Scene({
                    triggerElement: page,
                    triggerHook: 0.5
                }).setTween(showContent).addTo(controller);

/*                new ScrollMagic.Scene({
                    triggerElement: page,
                    triggerHook: 0,
                    offset: '80vh'
                }).setTween(hideContent).addTo(controller);*/
            });
        }
        _PageContents();

        function _About() {
            var __ = $('#about');
            var __aboutBg = __.find('.bg-list');
            var __aboutBgItems = __.find('.bg-list .item');

            var tl = gsap.timeline();
            tl.fromTo(__aboutBgItems, 0.5, { opacity: 0,}, { opacity: 1, delay: 0.5, stagger: 0.4 }, 1.5);

            new ScrollMagic.Scene({
                triggerElement: '#about',
                triggerHook: .2,
                duration: 200
            }).setTween(tl).addTo(controller);

        }
        _About();

        function _Collection() {
            var __ = $('#collection');
            var __vodkaList = __.find('.vodka-list');

            var tl = gsap.timeline();
            tl.from(__vodkaList, 1, { x: '-100%' }, { x: 0 });

            var hideCollection = gsap.timeline();
            hideCollection.to(__vodkaList, 1, { x: '-100%' });

            new ScrollMagic.Scene({
                triggerElement: '#collection',
                triggerHook: .2
            }).setTween(tl).addTo(controller);

            new ScrollMagic.Scene({
                triggerElement: '#collection',
                triggerHook: 0,
                offset: 500
            }).setTween(hideCollection).addTo(controller);
        }
        _Collection();

        function _Production() {
            var __ = $('#production');
            var _gazett = __.find('.animate-content .gazett');
            var _vittePerson = __.find('.animate-content .person');
            var _vittePict = __.find('.animate-content .vitte-pict');

            var _m = window.outerWidth > 1600 ? __.find('.mehanic.x1920') : __.find('.mehanic.x1440');
            var _mTop = _m.find('.pipe');
            var _mHidden = _m.find('.hidden');
            var _mBottles = _m.find('.bottles .item');
            var _mRoadWay = _m.find('.road svg');
            var _mRoadWills = _m.find('.road .wills');
            var _mGear1 = _m.find('.gears .gear-1');
            var _mGear2 = _m.find('.gears .gear-2');

            var tl = gsap.timeline();
            tl.add([gsap.fromTo(_mTop, 0.6, { x: '100%' }, { x: 0 }), gsap.to(_m, { className: _m.get(0).className + ' js-active' }), gsap.fromTo(_mHidden, 0.6, { opacity: 0 }, { opacity: 1 })]);
            new ScrollMagic.Scene({
                triggerElement: '#production',
                triggerHook: .2
            }).setTween(tl).addTo(controller);

            var tl2 = gsap.timeline();
            tl2.add([gsap.fromTo(_gazett, 0.4, { y: 100 }, { y: 0 }), gsap.fromTo(_vittePerson, 0.4, { y: 120 }, { y: 0 }, '-=0.35'), gsap.fromTo(_vittePict, 0.4, { opacity: 0 }, { opacity: 1 }, '-=0.35')]);

            new ScrollMagic.Scene({
                triggerElement: '#production',
                triggerHook: .3,
                duration: '60%'
            }).setTween(tl2).addTo(controller);
        }
        _Production();

        function _Cocktails() {
            var __ = $('#cocktails');
            var __cocktailsList = __.find('.cocktails-list');

            var tl = gsap.timeline();
            tl.from(__cocktailsList, 1, { x: '100%' });

            var hideList = gsap.timeline();
            hideList.to(__cocktailsList, 1, { x: '100%' });

            new ScrollMagic.Scene({
                triggerElement: __.get(0),
                triggerHook: .2
            }).setTween(tl).addTo(controller);
            new ScrollMagic.Scene({
                triggerElement: __.get(0),
                triggerHook: 0,
                offset: 500
            }).setTween(hideList).addTo(controller);
        }
        _Cocktails();

        function _Contacts() {
            var __ = $('#contacts');
            var _border = __.find('.button-wrapper .border');

            var tl = gsap.timeline();
            tl.staggerFromTo('#contacts .field-box', 1, { x: '100vw' }, { x: 0 }, 0.1);
            tl.fromTo(_border, 1, { y: 70, opacity: 0 }, { y: 0, opacity: 1, delay: -0.8 });

            new ScrollMagic.Scene({
                triggerElement: '#contacts',
                triggerHook: .2
            }).setTween(tl).addTo(controller);
        }
        _Contacts();
    }();

    //::::: MOBILE ANIMATION
    !function () {

        var mobMenu = $('.mobile-menu');
        $('.button-down, .mobile-menu a, .logo').on('click', function (e) {
            e.preventDefault();
            var to = $(e.target).attr('data-go');
            var from = $(e.target).closest('section').attr('data-page');

            if (to) {
                // mobileGoPage(to, from);
                $('html, body').stop().animate({
                    scrollTop: $('#' + to).get(0).offsetTop
                }, 1000);
            }
        });
        $('.mobile-hamburger').on('click', function (e) {
            e.preventDefault();
            var target = $(e.currentTarget);
            if (mobMenu.hasClass('is-active')) {
                mobMenu.stop().fadeOut();
            } else {
                mobMenu.stop().fadeIn().css('display', 'flex');
            }
            mobMenu.toggleClass('is-active');
            target.toggleClass('js-open');
        });
        $('.mobile-menu ul a, .logo').on('click', function (e) {
            e.preventDefault();
            var target = $(e.currentTarget);
            $('.mobile-menu ul a, .logo').removeClass('js-active');
            target.addClass('js-active');
            $('.mobile-hamburger').removeClass('js-open');
            $('.mobile-menu').stop().fadeOut().removeClass('is-active');
        });

        if ($vw > 1024) return;

        var from = null;
        function showStartPage() {
            mobileGoPage('start');
            from = 'start';
        }
        // showStartPage();

        function mobileGoPage(goTo, goFrom) {
            var toEl = $('#' + goTo);
            var fromEl = $('#' + from);

            console.log('TO PAGE: ' + goTo, 'FROM PAGE: ' + from);

            if (!from) from = 'start';
            if (!toEl || !fromEl) return;

            // ANIMATION
            if (goTo === 'about') {
                gsap.to(fromEl, 0.5, { opacity: 0, zIndex: -1 });
                gsap.fromTo(toEl, 0.5, { position: 'relative' }, { position: 'fixed', top: 0, opacity: 1, zIndex: 100 });
                gsap.from(toEl.find('.bottle'), 1, { opacity: 0, scale: 1.5, y: -100, delay: 0.3 });
                from = goTo;
            }
            if (goTo === 'collection') {
                gsap.to(fromEl, 1, { top: '-100vh', opacity: 0 });
                gsap.fromTo(toEl, 1, { position: 'relative', y: '100vh' }, { position: 'fixed', top: 0, y: 0, opacity: 1, zIndex: 100 });
                from = goTo;
            }
            if (goTo === 'production') {
                gsap.to(fromEl, 1, { top: '-100vh', opacity: 0, zIndex: -1 });
                gsap.fromTo(toEl, 1, { position: 'relative', opacity: 0 }, { position: 'fixed', top: 0, opacity: 1, zIndex: 100 });
                from = goTo;
            }
            if (goTo === 'cocktails') {
                if (from === 'contacts') {
                    gsap.to(fromEl, 1, { top: '100vh', opacity: 0, zIndex: -1 });
                    gsap.fromTo(toEl, 1, { position: 'relative', opacity: 0 }, { position: 'fixed', top: 0, opacity: 1, zIndex: 100 });
                    from = goTo;
                } else {
                    gsap.to(fromEl, 1, { top: '-100vh', opacity: 0, zIndex: -1 });
                    gsap.fromTo(toEl, 1, { position: 'relative', opacity: 0 }, { position: 'fixed', top: 0, opacity: 1, zIndex: 100 });
                    from = goTo;
                }
            }
            if (goTo === 'contacts') {
                gsap.to(fromEl, 1, { top: '-100vh', opacity: 0, zIndex: -1 });
                gsap.fromTo(toEl, 1, { position: 'relative', opacity: 0 }, { position: 'fixed', top: 0, opacity: 1, zIndex: 100 });
                from = goTo;
            }
            if (goTo === 'start') {
                gsap.to(fromEl, 1, { opacity: 0, zIndex: -1 });
                gsap.fromTo(toEl, 1, { position: 'relative', opacity: 0 }, { position: 'fixed', top: 0, opacity: 1, zIndex: 100 });
                from = goTo;
            }
        }

        //::::: VODKA SLIDER MOBILE
        $('.vodka-list').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            speed: 500,
            centerMode: true,
            dots: true,
            arrows: true,
            adaptiveHeight: true,
            responsive: [{
                breakpoint: 1025,
                settings: {
                    slidesToShow: 3
                }
            }, {
                breakpoint: 769,
                settings: {
                    slidesToShow: 2
                }
            }, {
                breakpoint: 576,
                settings: {
                    slidesToShow: 1,
                    centerMode: true
                }
            }]
        });
        var collectionIsAnimating = false;
        var lastVodkaCoords = null;
        $('.vodka-list .item:not(.js-mobile-open)').on('click', function (e) {
            var item = $(e.currentTarget);
            var itemPos = item.get(0).getBoundingClientRect();
            var section = item.closest('section');
            var slider = item.closest('.vodka-list');
            var different = +section.get(0).offsetHeight - item.get(0).offsetHeight + 120;

            lastVodkaCoords = itemPos;

            var otherSlides = slider.find('.item').toArray().filter(function (el) {
                return el !== e.currentTarget;
            });
            gsap.to(otherSlides, 0.3, { opacity: 0, zIndex: -1 });

            $('html, body').addClass('js-noscroll').stop().animate({
                scrollTop: section.get(0).offsetTop
            }, 500);

            section.addClass('js-mobile-open');
            slider.find('.slick-list').css('overflow', 'visible');

            var tl = gsap.timeline();
            tl.to(item, 0.5, { x: '-=' + itemPos.x, opacity: 1 });
            tl.to(section.find('.page-content p'), 0.5, { x: '-100vw' }, '-=0.5');
            tl.to(item.find('.content'), 0.5, { height: different, width: 'calc(100vw - 30px)' }, '-=0.3');
            tl.to(item.find('.img'), 0.5, { left: 'calc(100vw - 150px)' }, '-=0.4');
            tl.call(function () {
                item.addClass('js-mobile-open');
            });
        });
        $(document).on('click', 'section.collection.js-mobile-open h2', function (e) {
            e.preventDefault();
            var section = $(e.target).closest('section');
            var slider = section.find('.vodka-list');
            var activeEl = slider.find('.item.js-mobile-open');

            var otherSlides = slider.find('.item').toArray().filter(function (el) {
                return el !== activeEl.get(0);
            });
            gsap.to(otherSlides, 0.3, { opacity: 1, zIndex: 1 });

            var tl = gsap.timeline();
            tl.to(activeEl, 0.3, { x: 0 });
            tl.to(activeEl.find('.content'), 0.3, { height: 305, width: 220 }, '-=0.3');
            tl.to(activeEl.find('.img'), 0.3, { left: 0 }, '-=0.3');
            tl.to(section.find('.page-content p'), 0.5, { x: 0 });
            tl.call(function () {
                slider.find('.slick-list').css('overflow', 'hidden');
                $('html, body').removeClass('js-noscroll');
                activeEl.removeClass('js-mobile-open');
                $(e.target).closest('section').removeClass('js-mobile-open');
            });
        });

        //::::: COCKTAILS SLIDER MOBILE
        $('.cocktails-list').slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            speed: 400,
            arrows: false,
            dots: true,
            responsive: [
                {
                    breakpoint: 881,
                    settings: {
                        slidesToShow: 2
                    }
                },
                {
                    breakpoint: 769,
                    settings: {
                        slidesToShow: 2
                    }
                },{
                breakpoint: 577,
                settings: {
                    slidesToShow: 1
                }
            }]
        });
        var cocktailsIsAnimating = false;
        var lastCocktailCoords = null;
        $('.cocktails-list .item:not(.js-mobile-open)').on('click', function (e) {
            var item = $(e.currentTarget);
            var itemPos = item.get(0).getBoundingClientRect();
            var section = item.closest('section');
            var slider = item.closest('.cocktails-list');
            var offsetTop = slider.get(0).offsetTop;
            var otherItems = slider.find('.item').toArray().filter(function (el) {
                return el !== item.get(0);
            });

            lastCocktailCoords = itemPos;

            if (!cocktailsIsAnimating) {
                cocktailsIsAnimating = true;
                gsap.to(otherItems, 0.3, { opacity: 0 });

                section.addClass('js-mobile-open');
                $('html, body').addClass('js-noscroll').stop().animate({
                    scrollTop: section.get(0).offsetTop
                }, 500);

                var tl = new TimelineMax();
                tl.to(section.find('.page-content .animated p'), 0.5, { x: '-100vw' });
                tl.to(item, 0.5, { y: 200, x: '-=' + itemPos.x });
                tl.to(item.find('.img img'), 0.5, { y: -200, scale: 1.3 });
                tl.to(item.find('.content'), 0.5, {
                    height: '860px',
                    width: 'calc(100vw - 40px)'
                }, '-=0.5');
                tl.call(function () {
                    item.addClass('js-mobile-open');
                    cocktailsIsAnimating = false;
                });
            }
        });
        $(document).on('click', 'section.cocktails.js-mobile-open h2', function (e) {
            var section = $(e.currentTarget).closest('section');
            var slider = section.find('.cocktails-list');
            var activeItem = slider.find('.item.js-mobile-open');

            if (!cocktailsIsAnimating) {
                cocktailsIsAnimating = true;
                var tl = gsap.timeline();
                tl.to(section.find('.page-content .animated p'), 0.5, { x: '-100vw' });
                tl.to(activeItem.find('.content'), 0.5, {
                    height: 240,
                    x: 0,
                    width: 150
                });
                tl.to(activeItem, 0.5, { y: 0, x: '+=' + lastCocktailCoords.x }, '-=0.5');
                tl.to(activeItem.find('.img img'), 1, { y: 0, scale: 1 }, '-=0.5');
                tl.call(function () {
                    activeItem.removeClass('js-mobile-open');
                    gsap.to(slider.find('.item'), 0.3, { opacity: 1 });
                    $('html, body').removeClass('js-noscroll');
                    setTimeout(function () {
                        section.removeClass('js-mobile-open');
                    }, 500);
                });
                tl.to(section.find('.page-content .animated p'), 0.3, { x: 0, delay: 0.5 });
                tl.call(function () {
                    cocktailsIsAnimating = false;
                });
            }
        });

        // :::: SWIPE PAGES
        $("section.page[DEACTIVATED]").swipe({
            //Generic swipe handler for all directions
            allowPageScroll: "vertical",
            swipe: function swipe(event, direction, distance, duration, fingerCount, fingerData) {
                var sectionSwiped = $(event.target).closest('section');
                var pageName = sectionSwiped.attr('data-page');
                var sectionWithoutScroll = sectionSwiped.get(0).offsetHeight === window.outerHeight;

                var pageNext = void 0;
                if (direction === 'up') {
                    pageNext = sectionSwiped.next('section');
                }
                if (direction === 'down') {
                    pageNext = sectionSwiped.prev('section');
                }

                if (pageName !== 'start') {
                    if (sectionSwiped.scrollTop() === sectionSwiped.get(0).scrollHeight - sectionSwiped.get(0).offsetHeight) {
                        // gsap.fromTo(sectionSwiped, 1, {top: '0',opacity: 1}, {top: '-100%', opacity: 0, zIndex: -1});
                        // gsap.fromTo(pageNext, 1, {top: '100%', opacity: 0}, {top: 0, opacity: 1, zIndex: 1, position: 'fixed'});
                        mobileGoPage(pageNext.attr('data-page'));
                    }
                    if (sectionSwiped.scrollTop() === 0) {
                        mobileGoPage(pageNext.attr('data-page'));
                        pageNext.scrollTop(0);
                    }
                } else {
                    mobileGoPage(pageNext.attr('data-page'));
                }
            }
        });
    }();
});