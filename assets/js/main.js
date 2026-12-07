/*
	Hyperspace by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$body = $('body'),
		$sidebar = $('.sidebar');

	// Breakpoints.
		breakpoints({
			xlarge:   [ '1281px',  '1680px' ],
			large:    [ '981px',   '1280px' ],
			medium:   [ '737px',   '980px'  ],
			small:    [ '481px',   '736px'  ],
			xsmall:   [ null,      '480px'  ]
		});

	// Hack: Enable IE flexbox workarounds.
		if (browser.name == 'ie')
			$body.addClass('is-ie');

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Forms.

		// Hack: Activate non-input submits.
			$('form').on('click', '.submit', function(event) {

				// Stop propagation, default.
					event.stopPropagation();
					event.preventDefault();

				// Submit form.
					$(this).parents('form').submit();

			});

	// Sidebar.
		if ($sidebar.length > 0) {

			var $sidebar_a = $sidebar.find('a');

			$sidebar_a
				.addClass('scrolly')
				.on('click', function() {

					var $this = $(this);

					// External link? Bail.
						if ($this.attr('href').charAt(0) != '#')
							return;

					// Deactivate all links.
						$sidebar_a.removeClass('active');

					// Activate link *and* lock it (so Scrollex doesn't try to activate other links as we're scrolling to this one's section).
						$this
							.addClass('active')
							.addClass('active-locked');

				})
				.each(function() {

					var	$this = $(this),
						id = $this.attr('href');

					// Link to another page (e.g. research/urop.html)? Not a section; bail
					// before $(id) chokes on it as a selector.
						if (id.charAt(0) != '#')
							return;

					var	$section = $(id);

					// No section for this link? Bail.
						if ($section.length < 1)
							return;

					// Scrollex.
						$section.scrollex({
							mode: 'middle',
							top: '-20vh',
							bottom: '-20vh',
							initialize: function() {

								// Deactivate section.
									$section.addClass('inactive');

							},
							enter: function() {

								// Activate section.
									$section.removeClass('inactive');

								// No locked links? Deactivate all links and activate this section's one.
									if ($sidebar_a.filter('.active-locked').length == 0) {

										$sidebar_a.removeClass('active');
										$this.addClass('active');

									}

								// Otherwise, if this section's link is the one that's locked, unlock it.
									else if ($this.hasClass('active-locked'))
										$this.removeClass('active-locked');

							}
						});

				});

		}

	// Scrolly.
		$('.scrolly').scrolly({
			speed: 1000,
			offset: function() {

				// If <=large, >small, and sidebar is present, use its height as the offset.
					if (breakpoints.active('<=large')
					&&	!breakpoints.active('<=small')
					&&	$sidebar.length > 0)
						return $sidebar.height();

				return 0;

			}
		});

	// Spotlights.
		$('.spotlights > section')
			.scrollex({
				mode: 'middle',
				top: '-10vh',
				bottom: '-10vh',
				initialize: function() {

					// Deactivate section.
						$(this).addClass('inactive');

				},
				enter: function() {

					// Activate section.
						$(this).removeClass('inactive');

				}
			})
			.each(function() {

				var	$this = $(this),
					$image = $this.find('.image'),
					$img = $image.find('img'),
					x;

				// Assign image.
					$image.css('background-image', 'url(' + $img.attr('src') + ')');

				// Set background position.
					if (x = $img.data('position'))
						$image.css('background-position', x);

				// Hide <img>.
					$img.hide();

			});

	// Features.
		$('.features')
			.scrollex({
				mode: 'middle',
				top: '-20vh',
				bottom: '-20vh',
				initialize: function() {

					// Deactivate section.
						$(this).addClass('inactive');

				},
				enter: function() {

					// Activate section.
						$(this).removeClass('inactive');

				}
			});


	// Photoalbum.
		var $photoalbum = $('.photoalbum');

		// Thumbs.
			$photoalbum.children('.thumb').each(function() {

				var	$this = $(this),
					$image = $this.find('.image'), $image_img = $image.children('img'),
					x;

				// No image? Bail.
					if ($image.length == 0)
						return;

				// Image.
				// This sets the background of the "image" <span> to the image pointed to by its child
				// <img> (which is then hidden). Gives us way more flexibility.

					// Set background.
						$image.css('background-image', 'url(' + $image_img.attr('src') + ')');

					// Set background position.
						if (x = $image_img.data('position'))
							$image.css('background-position', x);

					// Hide original img.
						$image_img.hide();

			});


		// Poptrox.
			$photoalbum.poptrox({
				baseZIndex: 20000,
				caption: function($a) {

					var s = '';

					$a.nextAll().each(function() {
						s += this.outerHTML;
					});

					return s;

				},
				fadeSpeed: 300,
				onPopupClose: function() { $body.removeClass('modal-active'); },
				onPopupOpen: function() { $body.addClass('modal-active'); },
				overlayOpacity: 0,
				popupCloserText: '',
				popupHeight: 150,
				popupLoaderText: '',
				popupSpeed: 300,
				popupWidth: 150,
				selector: '.thumb > a.image',
				usePopupCaption: true,
				usePopupCloser: true,
				usePopupDefaultStyling: false,
				usePopupForceClose: true,
				usePopupLoader: true,
				usePopupNav: true,
				windowMargin: 50
			});

			// Hack: Set margins to 0 when 'xsmall' activates.
				breakpoints.on('<=xsmall', function() {
					$photoalbum[0]._poptrox.windowMargin = 0;
				});

				breakpoints.on('>xsmall', function() {
					$photoalbum[0]._poptrox.windowMargin = 50;
				});

			document.addEventListener("DOMContentLoaded", function () {

				function initCarousel(carouselId) {

					const carousel = document.getElementById(carouselId);
					if (!carousel) return;

					const images = carousel.querySelectorAll(":scope > section > .image");
					const prev = carousel.querySelector(":scope .nav-arrows .prev");
					const next = carousel.querySelector(":scope .nav-arrows .next");

					if (images.length === 0) return;

					let currentIndex = 0;
					let interval;

					function showImage(index) {
						images.forEach((img, i) => {
							img.classList.toggle("active", i === index);
						});
					}

					function showNextImage() {
						currentIndex = (currentIndex + 1) % images.length;
						showImage(currentIndex);
					}

					function showPrevImage() {
						currentIndex = (currentIndex - 1 + images.length) % images.length;
						showImage(currentIndex);
					}

					function startAutoRotate() {
						interval = setInterval(showNextImage, 5000);
					}

					function stopAutoRotate() {
						clearInterval(interval);
					}

					next?.addEventListener("click", () => {
						stopAutoRotate();
						showNextImage();
						startAutoRotate();
					});

					prev?.addEventListener("click", () => {
						stopAutoRotate();
						showPrevImage();
						startAutoRotate();
					});

					showImage(currentIndex);
					startAutoRotate();
				}

				// Initialize each carousel independently
				initCarousel("news");
				initCarousel("adventures");

				const toggleBtn = document.getElementById("toggle-btn");
				const newsList = document.getElementById("news-list");
				let isExpanded = false;

				toggleBtn.addEventListener("click", function () {
					if (isExpanded) {
						// Collapse the list
						const items = newsList.querySelectorAll("li:nth-child(n+6)");
						items.forEach(item => item.style.display = "none");
						toggleBtn.textContent = "Show more";
					} else {
						// Expand the list
						const items = newsList.querySelectorAll("li:nth-child(n+6)");
						items.forEach(item => item.style.display = "list-item");
						toggleBtn.textContent = "Show less";
					}
					isExpanded = !isExpanded;
				});
			});
				

})(jQuery);


