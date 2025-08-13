'use strict';

String.prototype.repeat = function (n) {
    return new Array(n + 1).join(this);
}
var _typeof = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function (obj) {
    return typeof obj;
} : function (obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol ? "symbol" : typeof obj;
};

!function () {

    var $vw = window.outerWidth;
    var $vh = window.outerHeight;

    if ($vw <= 1024) {
    }

    if ($vw <= 1024) return;

    //:::::::::::::: Функция для перемещения скролла по Y координате, плавно с указанным кол-вом миллесекунд
    var $scrollTo = function $scrollTo(y, speed) {
        y = y || 0;
        speed = speed || 1000;

        if (window.scrollY !== y) {
            $('html, body').stop().animate({
                scrollTop: y
            }, speed);
        }
    };

    //:::::::: Анимация меню при скролле + при нажатии на ссылки в меню и логотип :::::://
    var _sections = [];
    var navIsAnimated = true;

    $('section:not(#start)').each(function (i, s) {
        _sections.push({
            el: s,
            posY: s.offsetTop,
            id: s.id
        });
    });

    function navChanged(target, callback) {
        var link = $(target);
        if (!link && !link.get(0)) return;

        var _id = link.attr('href');
        if ($(_id)) {

            $('.header .nav .line').addClass('js-show').css({
                width: link.get(0).offsetWidth - 35,
                left: link.get(0).parentElement.offsetLeft + 30
            });

            $('.header .nav a').removeClass('js-active');
            link.addClass('js-active');

            typeof callback === 'function' && callback(_id);
        }
    }

    function scrollMoveNavLine() {
        var scrollPos = window.scrollY;
        var navLine = $('.header .nav .line');

        if (scrollPos < +$('#about').get(0).offsetTop - 200) {
            navLine.hasClass('js-show') && navLine.removeClass('js-show');
            $('.header .nav a').removeClass('js-active');
        } else {
            var sBefore = _sections.filter(function (s) {
                return scrollPos > s.posY - 200;
            });
            var currentSection = sBefore[sBefore.length - 1];

            if (currentSection !== undefined) {
                var _id = currentSection.id;

                if (navIsAnimated) {
                    var byLink = $('.header .nav a[href="#' + _id + '}"]');
                    var notByLink = $('.header .nav a[href!="#' + _id + '}"]');
                    navChanged(byLink);
                }
            } else {
                $('.header .nav a').removeClass('js-active');
            }
        }
    }

    $(window).on('scroll', function () {
        var scrollPos = window.scrollY;
        scrollMoveNavLine();
    });
    $('.header .nav a, .header .logo').on('click', function (e) {
        e.preventDefault();
        navIsAnimated = false;
        var displaySpeed = window.innerWidth > 1366 ? 2000 : 500;
        navChanged(e.target, function (id) {
            $('html, body').stop().animate({
                scrollTop: $(id).get(0).offsetTop
            }, displaySpeed, function () {
                navIsAnimated = true;
            });
        });
    });

    //:::::::::::::::::::::: Работа со списком водки :::::::::::::::::::::://
    var itemIsOpened = false,
        isAnimate = false,
        lastItemOpened = null,
        items_map = [];


    function setCollectionItemSliders() {
        $('.collection-item-slider:not(.slick-slider)').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            fade: true,
            dots: true,
            draggable: false
        })
    }

    setCollectionItemSliders();


    function openBottleItem(boutle) {
        var _bottle = $('.vodka-list .item:eq(' + boutle + ')') || false;
        if (!_bottle) return;


        lastItemOpened = _bottle;
        setCollectionItemSliders();


        var _section = _bottle.closest('section');
        $scrollTo(_section.get(0).offsetTop);


        var listWrapper = _section.find('.vodka-list');
        var selectedItemIndex = _bottle.index();

        $('body').addClass('js-noscroll');

        if (!itemIsOpened) {
            // Set start position bottles
            listWrapper.find('.item').toArray().forEach(function (item, index) {
                items_map.push({
                    left: item.offsetLeft,
                    top: item.offsetTop,
                    width: item.offsetWidth,
                    el: $(item).clone()
                });
            });

            _section.addClass('js-item-opened');
            gsap.to(_section.find('.animated p'), 1, {opacity: 0});
            gsap.to(_section.find('h2'), 1, {x: '-35vw'});

            var tl = gsap.timeline();

            tl.set(listWrapper.find('.item:not(.js-open)'), {
                position: 'absolute',
                left: function left(i, el) {
                    return el.offsetLeft;
                },
                top: 0
            });
            if ($vw > 1366) {
                tl.to(_bottle, 1, {left: 'calc(100% - 250px)', top: '-35vh'});
            }
            if ($vw === 1366) {
                tl.to(_bottle, 1, {left: 'calc(100% - 250px)', top: '-25vh'});
            }
            if ($vw < 1366 && $vw > 1200) {
                tl.to(_bottle, 1, {left: 'calc(100% - 250px)', top: '-20vh'});
            }
            _bottle.addClass('js-open');


            var otherItems = listWrapper.find('.item:not(.js-open)');
            tl.to(otherItems, 1, {
                left: function left(i, el) {
                    $(el).addClass('is-wait');
                    el.setAttribute('data-index', i + 1);
                    if ($vw >= 1366 && $vw < 1441) {
                        return 0 + 90 * i;
                    } else {
                        return 0 + 135 * i;
                    }
                },
                // marginTop: 100,
                delay: -1
            });

            itemIsOpened = true;
        } else {
            var _ret = function () {
                if (isAnimate) return {
                    v: void 0
                };

                isAnimate = true;
                var currentItem = listWrapper.find('.item.js-open');
                currentItem.find('.collection-item-slider').slick('unslick');

                var cloneCurrent = currentItem.clone();
                $(cloneCurrent).removeClass('js-open').addClass('is-wait');

                $(cloneCurrent).get(0).style.cssText = '';
                gsap.set(cloneCurrent, {left: '-300', top: 0, opacity: 0, position: 'absolute'});

                var leftItems = listWrapper.find('.item.is-wait').toArray().filter(function (el, i) {
                    return el !== _bottle.get(0) && i < selectedItemIndex;
                });

                var tl = gsap.timeline();
                if ($vw > 1366) {
                    tl.to(currentItem, 1, {left: '+=20vw', opacity: 0, width: 235});
                }
                if ($vw >= 1200 && $vw <= 1366) {
                    tl.to(currentItem, 1, {left: '+=20vw', opacity: 0, width: 90});
                }
                tl.call(function () {
                    $(currentItem).removeClass('js-open');
                });

                listWrapper.prepend(cloneCurrent);

                tl.to(leftItems, 1, {
                    left: function left(i, el) {
                        listWrapper.find('.item.is-wait').each(function (i, item) {
                            $(item).attr('data-index', i + 1);
                        });
                        if ($vw >= 1366 && $vw < 1441) {
                            return '+=90';
                        }
                        if ($vw > 1440) {
                            return '+=135';
                        }
                    }
                });
                if ($vw > 1366) {
                    tl.to(_bottle, 1, {left: 'calc(100% - 250px)', top: '-35vh', marginTop: 0, delay: -2});
                }
                if ($vw <= 1366 && $vw > 1280) {
                    tl.to(_bottle, 1, {left: 'calc(100% - 250px)', top: '-25vh', marginTop: 0, delay: -2});
                }
                _bottle.removeClass('is-wait').addClass('js-open').removeAttr('data-index');

                tl.to(cloneCurrent, 1, {left: '0%', opacity: 1, delay: -1, top: 0});
                $(cloneCurrent).attr('data-index', 1);

                tl.call(function () {
                    $(currentItem).remove();
                    isAnimate = false;
                });
            }();

            if ((typeof _ret === 'undefined' ? 'undefined' : _typeof(_ret)) === "object") return _ret.v;
        }


    }

    function resetBottles() {
        var section = $('section.collection');
        var list = $('section.collection .vodka-list');
        var listItems = list.find('.item');

        var tl = gsap.timeline();
        tl.to(list, 1, {x: '-150vw'});
        tl.set(list, {x: 0, y: '100vh', opacity: 0});

        tl.to(section.find('h2'), {x: 0, delay: -1});
        tl.call(function () {
            section.removeClass('js-item-opened');
        });
        tl.to(section.find('.animated p'), 0.5, {opacity: 1});

        tl.set(listItems, {left: 0, top: 0, opacity: 0, position: 'relative'});
        tl.call(function () {

            listItems.attr('style', '');
            listItems.toArray().forEach(function (el, i) {
                el.className = 'item';
                el.removeAttribute('data-index');
            });

            tl.to(list, 0.5, {y: 0, opacity: 1});

            $('body').removeClass('js-noscroll');
            isAnimate = false;
            itemIsOpened = false;
        });
    }

    $(document).on('click', 'section.collection.js-item-opened h2', function (e) {
        e.preventDefault();
        resetBottles();
    });
    $(document).on('click', '.vodka-list .item:not(.js-open)', function (e) {
        var el = $(e.target).is('.item') ? $(e.target) : $(e.target).closest('.item');
        openBottleItem(el.index());
    });

    // Функция возвращающая координаты мыши относительно указанного элемента
    // Плюс показывает сторону в какой находится мыш, ВЕРХ, НИЗ , ПРАВО , ЛЕВО
    function $mouseParallax(el, callback) {
        $(el).on('mousemove', function (e) {
            var $el = $(e.currentTarget);

            var x = e.clientX;
            var y = e.clientY;
            var elRightSide = x > $el.offsetWidth / 2;
            var elLeftSide = x < $el.offsetWidth / 2;
            var elTopSide = y < $el.offsetHeight / 2;
            var elBottomSide = y > $el.offsetHeight / 2;

            if (typeof callback === 'function') {
                callback({
                    x: x, y: y,
                    isLeft: elLeftSide,
                    isRight: elRightSide,
                    isTop: elTopSide,
                    isBottom: elBottomSide
                });
            }
        });
    }


    //::::::::::::::: Работа со списком коктейлей :::::::::::::://
    var lastCockatilOpened = null;
    var cocktailIsAnimate = false;
    var cocktailIsOpen = false;
    var lastCocktailIndex = null;

    var createCocktailsNav = function () {
        const count = $('.cocktails-list .slide:not(.slick-cloned)').length;
        const newButtons = '<button></button>'.repeat(count + 1)
        $('.cocktails-nav .dots').append(newButtons)
    }
    createCocktailsNav();

    var openCocktail = function (index) {
        index = (index <= $('.cocktails-list .slide:not(.slick-cloned)').length) ? index : 0;


        var currentItem = $('.cocktails-list .slide .item.js-open') || false;
        var item = $('.cocktails-list .slide[data-slick-index="' + index + '"] .item');
        var itemCoords = item.parent().get(0).getBoundingClientRect();

        var slider = item.closest('.slick-slider');
        gsap.set(slider.find('.slick-list'), {overflow: 'visible'})

        var otherItems = slider.find('.slide[data-slick-index!="' + index + '"] .item');

        $('section.page.cocktails').addClass('js-item-opened');
        $('html, body').stop().animate({
            scrollTop: $('section.page.cocktails').get(0).offsetTop
        }, 500).addClass('js-noscroll');

        const tl = gsap.timeline();

        if (!cocktailIsAnimate) {
            cocktailIsAnimate = true;

            gsap.to(item.find('.img img'), 0.3, {scale: 1.2});

            if (!cocktailIsOpen) {
                tl.to(otherItems, 0.5, {opacity: 0});
                tl.to(item, 0.5, {x: '-=' + itemCoords.left});
                tl.call(function () {
                    item.addClass('js-open');
                    cocktailIsOpen = true;
                    cocktailIsAnimate = false;
                });
            } else {
                item.addClass('js-open');
                tl.to(lastCockatilOpened.item, 0.5, {opacity: 0})
                tl.set(lastCockatilOpened.item, {x: '+=' + (lastCockatilOpened.coords.left)})
                tl.set(item, {x: '-=' + itemCoords.left});
                tl.to(item, {opacity: 1});
                tl.call(function () {
                    otherItems.removeClass('js-open');
                    cocktailIsAnimate = false;
                })

            }

            lastCockatilOpened = {item: item, coords: itemCoords}
            lastCocktailIndex = index;
            innerSliderNav(index);

        }


    }
    var closeCocktails = function () {
        var slider = $('.cocktails-list .slick-list');
        var items = $('.cocktails-list .slide .item');

        gsap.to(items.find('.img img'), 0.3, {scale: 1})
        gsap.to(items, 0.5, {opacity: 1});
        gsap.to(lastCockatilOpened.item, {x: '+=' + lastCockatilOpened.coords.left})
        items.removeClass('js-open');
        slider.css('overflow', 'hidden');
        cocktailIsOpen = false;
        cocktailIsAnimate = false;
        $('html, body').removeClass('js-noscroll');
        $('section.page.cocktails').removeClass('js-item-opened');

    }


    var innerSliderNav = function (index) {
        $('section.page.cocktails .cocktails-nav .dots button').removeClass('active')

        if (index < $('section.page.cocktails .cocktails-nav .dots button').length) {
            $('section.page.cocktails .cocktails-nav .dots button:eq(' + (index) + ')').addClass('active')
        } else {
            $('section.page.cocktails .cocktails-nav .dots button:eq(0)').addClass('active')
        }

    }

    $(document).on('click', 'section.cocktails .cocktails-list .item:not(.js-open)', function (e) {
        var index = $(e.currentTarget).parent().attr('data-slick-index');
        openCocktail(index);
    });
    $(document).on('click', 'section.cocktails h2', function (e) {
        e.preventDefault();
        closeCocktails();
    })
    $('.cocktails-nav .next').on('click', function (e) {
        e.preventDefault();
        var nextIndex = lastCockatilOpened.item.parent().next().attr('data-slick-index');
        openCocktail(nextIndex);
    });
    $('.cocktails-nav .prev').on('click', function (e) {
        e.preventDefault();
        var prevIndex = lastCockatilOpened.item.parent().prev().attr('data-slick-index');
        openCocktail(prevIndex);
    })


    //:::::::: Слайдер коктейлей ::::::::::::://
    $('.cocktails-list').slick({
        slidesToScroll: 1,
        dots: true,
        slidesToShow: 4,
        infinite: true,
        speed: 500,
        draggable: false,
        responsive: [{
            breakpoint: 1921,
            settings: {
                slidesToShow: 4,
                variableWidth: ($('.cocktails-list .item').length <= 4)
            }
        }, {
            breakpoint: 1601,
            settings: {
                slidesToShow: 3,
                variableWidth: ($('.cocktails-list .item').length <= 3)
            }
        },
            {
                breakpoint: 1201,
                settings: {
                    slidesToShow: 3,
                    variableWidth: true
                }
            },
            {
                breakpoint: 801,
                settings: {
                    slidesToShow: 2,
                    variableWidth: false
                }
            },
            {
                breakpoint: 577,
                settings: {
                    slidesToShow: 1,
                    variableWidth: false
                }
            }]
    });
}();
