$(document).ready(function () {
	marcarEnlaceActivo();
	completarAnio();
	animarMarcadores();
});

// Resalta en la barra superior el enlace de la página actual
function marcarEnlaceActivo() {
	var rutaActual = window.location.pathname;
	$('.navbar-nav .nav-link').each(function () {
		if ($(this).attr('href') === rutaActual) {
			$(this).addClass('active').attr('aria-current', 'page');
		}
	});
}

// Escribe el año actual en el pie de página
function completarAnio() {
	$('#anio').text(new Date().getFullYear());
}

// Al cargar la página, los marcadores de la hoja de ejemplo
// se desplazan desde el inicio hasta su valor
function animarMarcadores() {
	var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (sinMovimiento) {
		return;
	}
	$('.marcador').each(function () {
		var destino = $(this).data('pos') + '%';
		$(this).css('left', '0%').delay(300).animate({ left: destino }, 900);
	});
}
