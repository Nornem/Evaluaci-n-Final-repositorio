// PETROPERÚ Conecta - interacciones simples
// Idea clave: la IA sugiere, el usuario decide (control del usuario)

function $(id) { return document.getElementById(id); }

function mostrar(id, texto) {
  var el = $(id);
  if (!el) return;
  el.textContent = texto;
  el.classList.remove('oculto');
}

/* ---------- Conductor ---------- */
if ($('btn-por-que')) {
  // Divulgación progresiva: la explicación aparece solo si la pide
  $('btn-por-que').addEventListener('click', function () {
    $('explicacion').classList.toggle('oculto');
  });

  // Control del usuario: puede corregir su vehículo
  $('btn-cambiar').addEventListener('click', function () {
    var nuevo = prompt('¿Qué auto tienes? (marca, modelo y año)');
    if (nuevo) $('auto').textContent = nuevo;
  });
}

/* ---------- Transportista ---------- */
if ($('btn-voz')) {
  // Interfaz de voz (simulada): retroalimentación visible
  $('btn-voz').addEventListener('click', function () {
    var btn = this;
    btn.classList.add('escuchando');
    btn.textContent = 'Escuchando…';
    setTimeout(function () {
      btn.classList.remove('escuchando');
      btn.textContent = 'Hablar';
      $('texto-voz').textContent = '«¿Dónde cargo más barato en los próximos 100 km?»';
    }, 1500);
  });

  // La IA no cambia la ruta sola: espera confirmación
  $('btn-si').addEventListener('click', function () {
    $('sugerencia').classList.add('oculto');
    mostrar('msg-sugerencia', '✓ Parada en el km 85 agregada a tu ruta.');
  });
  $('btn-no').addEventListener('click', function () {
    $('sugerencia').classList.add('oculto');
    mostrar('msg-sugerencia', 'Listo, no se agregó la parada. Tu ruta sigue igual.');
  });
}

/* ---------- Empresa ---------- */
if ($('btn-revisar')) {
  // Borrador editable: el usuario revisa antes de enviar
  $('btn-revisar').addEventListener('click', function () {
    var galones = $('volumen').value;
    mostrar('msg-prediccion', 'Borrador de ' + galones + ' galones listo para revisar. Aún no se ha enviado.');
  });
  $('btn-descartar').addEventListener('click', function () {
    $('prediccion').classList.add('oculto');
    mostrar('msg-prediccion', 'Sugerencia descartada.');
  });

  // Prevención de errores + retroalimentación clara (evita doble clic)
  $('btn-nueva').addEventListener('click', function () {
    var btn = this;
    btn.disabled = true;
    btn.textContent = 'Enviando…';
    setTimeout(function () {
      btn.textContent = 'Solicitud registrada';
      mostrar('msg-nueva', '✓ Solicitud N.° 12346 registrada. Te enviamos la confirmación por correo.');
    }, 1200);
  });
}
