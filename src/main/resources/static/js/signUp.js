// Mismos límites que las validaciones de las clases Usuario y PasswordServiceImpl
var REGLAS = {
	nombreCompleto: { min: 3, max: 100 },
	nombreUsuario: { min: 4, max: 30 },
	email: { min: 15, max: 75 },
	password: { min: 8, max: 72 }
};

// Cada campo del formulario con la función que devuelve su mensaje de error
// (texto vacío si el valor es válido)
var VALIDACIONES = [
	{ id: 'nombreCompleto', mensaje: mensajeNombreCompleto },
	{ id: 'nombreUsuario', mensaje: mensajeNombreUsuario },
	{ id: 'email', mensaje: mensajeEmail },
	{ id: 'password', mensaje: mensajePassword },
	{ id: 'confirmarPassword', mensaje: mensajeConfirmacion }
];

$(document).ready(function () {
	marcarEnlaceActivo();
	completarAnio();
	configurarFormulario();
});

// ---------- Barra y pie ----------

function marcarEnlaceActivo() {
	var rutaActual = window.location.pathname;
	$('.navbar-nav .nav-link').each(function () {
		if ($(this).attr('href') === rutaActual) {
			$(this).addClass('active').attr('aria-current', 'page');
		}
	});
}

function completarAnio() {
	$('#anio').text(new Date().getFullYear());
}

// ---------- Formulario ----------

function configurarFormulario() {
	var $formulario = $('#formRegistro');

	$formulario.on('submit', validarFormulario);

	// Al salir de un campo con contenido, se valida
	$formulario.on('focusout', 'input, select', function () {
		if (!esVacio($(this).val())) {
			validarPorId(this.id);
		}
	});

	// Si el campo ya tenía un error, se revalida mientras se corrige
	$formulario.on('input change', 'input, select', function () {
		if ($(this).hasClass('campo-error')) {
			validarPorId(this.id);
		}
	});

	$('#password').on('input', function () {
		actualizarRequisitos($(this).val());
		if (!esVacio($('#confirmarPassword').val())) {
			validarPorId('confirmarPassword');
		}
	});

	$('#btnVerPassword').on('click', alternarVisibilidad);
}

function validarFormulario(evento) {
	var primerCampoConError = null;
	for (var i = 0; i < VALIDACIONES.length; i++) {
		var valido = validarPorId(VALIDACIONES[i].id);
		if (!valido && primerCampoConError === null) {
			primerCampoConError = VALIDACIONES[i].id;
		}
	}
	// Si hay errores no se envía el formulario y el foco va al primer campo inválido
	if (primerCampoConError !== null) {
		evento.preventDefault();
		$('#' + primerCampoConError).trigger('focus');
	}
}

function validarPorId(id) {
	var valido = true;
	for (var i = 0; i < VALIDACIONES.length; i++) {
		if (VALIDACIONES[i].id === id) {
			var valor = String($('#' + id).val() || '');
			valido = mostrarError(id, VALIDACIONES[i].mensaje(valor));
		}
	}
	return valido;
}

function mostrarError(id, mensaje) {
	var $campo = $('#' + id);
	if (mensaje !== '') {
		$campo.addClass('campo-error').attr('aria-invalid', 'true');
	} else {
		$campo.removeClass('campo-error').removeAttr('aria-invalid');
	}
	$('#error-' + id).text(mensaje);
	return mensaje === '';
}

// ---------- Contraseña: requisitos y visibilidad ----------

function actualizarRequisitos(valor) {
	var cumple = {
		largo: valor.length >= REGLAS.password.min && valor.length <= REGLAS.password.max,
		espacios: valor.length > 0 && valor.indexOf(' ') === -1,
		mayuscula: /\p{Lu}/u.test(valor),
		minuscula: /\p{Ll}/u.test(valor),
		numero: /\p{Nd}/u.test(valor)
	};
	$('#requisitosPassword li').each(function () {
		$(this).toggleClass('cumplida', cumple[$(this).data('regla')]);
	});
}

function alternarVisibilidad() {
	var estabaOculta = $('#password').attr('type') === 'password';
	$('#password, #confirmarPassword').attr('type', estabaOculta ? 'text' : 'password');
	$(this).text(estabaOculta ? 'Ocultar' : 'Mostrar').attr('aria-pressed', String(estabaOculta));
}

// ---------- Mensajes de cada campo ----------

function esVacio(valor) {
	return valor === null || valor === undefined || String(valor).trim() === '';
}

function mensajeNombreCompleto(valor) {
	var mensaje = '';
	if (esVacio(valor)) {
		mensaje = 'El nombre completo es obligatorio.';
	} else if (valor.length > REGLAS.nombreCompleto.max) {
		mensaje = 'El nombre completo no debe superar los ' + REGLAS.nombreCompleto.max + ' caracteres.';
	} else if (valor.length < REGLAS.nombreCompleto.min) {
		mensaje = 'El nombre completo debe tener al menos ' + REGLAS.nombreCompleto.min + ' caracteres.';
	} else if (!/^[\p{L} ]+$/u.test(valor)) {
		mensaje = 'El nombre completo solo puede contener letras y espacios.';
	}
	return mensaje;
}

function mensajeNombreUsuario(valor) {
	var mensaje = '';
	if (esVacio(valor)) {
		mensaje = 'El nombre de usuario es obligatorio.';
	} else if (valor.length > REGLAS.nombreUsuario.max) {
		mensaje = 'El nombre de usuario no debe superar los ' + REGLAS.nombreUsuario.max + ' caracteres.';
	} else if (valor.length < REGLAS.nombreUsuario.min) {
		mensaje = 'El nombre de usuario debe tener al menos ' + REGLAS.nombreUsuario.min + ' caracteres.';
	} else if (valor.indexOf(' ') !== -1) {
		mensaje = 'El nombre de usuario no debe contener espacios.';
	}
	return mensaje;
}

function mensajeEmail(valor) {
	var mensaje = '';
	if (esVacio(valor)) {
		mensaje = 'El email es obligatorio.';
	} else if (valor.length > REGLAS.email.max) {
		mensaje = 'El email no debe superar los ' + REGLAS.email.max + ' caracteres.';
	} else if (valor.length < REGLAS.email.min) {
		mensaje = 'El email debe tener al menos ' + REGLAS.email.min + ' caracteres.';
	} else if (valor.indexOf('@') === -1) {
		mensaje = 'El email no tiene formato válido.';
	}
	return mensaje;
}

function mensajePassword(valor) {
	var mensaje = '';
	if (esVacio(valor)) {
		mensaje = 'La contraseña es obligatoria.';
	} else if (valor.length > REGLAS.password.max) {
		mensaje = 'La contraseña no debe superar los ' + REGLAS.password.max + ' caracteres.';
	} else if (valor.length < REGLAS.password.min) {
		mensaje = 'La contraseña debe tener al menos ' + REGLAS.password.min + ' caracteres.';
	} else if (valor.indexOf(' ') !== -1) {
		mensaje = 'La contraseña no debe contener espacios.';
	} else if (!/\p{Lu}/u.test(valor)) {
		mensaje = 'La contraseña debe tener al menos una mayúscula.';
	} else if (!/\p{Ll}/u.test(valor)) {
		mensaje = 'La contraseña debe tener al menos una minúscula.';
	} else if (!/\p{Nd}/u.test(valor)) {
		mensaje = 'La contraseña debe tener al menos un número.';
	}
	return mensaje;
}

function mensajeConfirmacion(valor) {
	var mensaje = '';
	if (esVacio(valor)) {
		mensaje = 'Repetí la contraseña.';
	} else if (valor !== String($('#password').val() || '')) {
		mensaje = 'Las contraseñas no coinciden.';
	}
	return mensaje;
}
