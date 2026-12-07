# Redes sociales y número de pedido

Implementado el 7 de diciembre de 2026.

Separación final de vistas: redes sociales ahora tiene su propia ruta `/redes` y componente `SocialPage`. Se retiró del pie compartido para que no aparezca en inicio, menú, historia ni cómo pedir. El navbar utiliza navegación SPA y marca la ruta activa. La compilación genera automáticamente el fallback de Netlify para `/redes`. Pruebas de navegador verifican navegación sin recarga, Atrás/Adelante, acceso directo, recarga y tamaños móviles, además del carrito. No cambia la base de datos.

Estado final tras la corrección solicitada: el navbar añade únicamente «Redes sociales», sin enlace independiente a WhatsApp. Instagram y WhatsApp permanecen dentro del apartado de redes con su separación inferior. El carrito ya no muestra el número ni consulta el último pedido para mostrarlo; se conserva la numeración en Supabase y en el mensaje de WhatsApp. Las descripciones posteriores de números visibles en el carrito documentan versiones anteriores. Verificado: lint, 9 pruebas unitarias, build y prueba de navegador con dos pedidos, reapertura y recarga sin número visible. Datos ficticios eliminados.

Ajuste posterior: separación inferior de 64 px (40 px en móvil), enlace a WhatsApp en redes y accesos a redes/WhatsApp en la navegación. El carrito muestra destacado el último número preparado, incluso después de cerrar y recargar. Se consulta únicamente el número más reciente mediante las políticas RLS existentes, sin volver a mostrar la lista del historial. Un carrito nuevo indica que su número se asignará al continuar a WhatsApp; no se inventan números antes de guardar. Verificado en navegador a 320, 390 y 1440 px, con dos pedidos ficticios, reapertura y recarga; 9 pruebas unitarias, lint y build aprobados. Usuario de pruebas eliminado tras verificar.

- Apartado “Encuéntranos en redes” antes del pie de página, compartido por las vistas. Enlace a https://www.instagram.com/lilasbolivia/ con apertura en otra pestaña, etiqueta accesible y protección noopener/noreferrer. Diseño revisado a 390 y 1440 px.
- Nueva migración `20261207000100_order_numbers.sql`: columna `order_number` bigint identity y restricción UNIQUE en `order_history`. PostgreSQL asigna el número; el navegador no lo calcula. Los registros anteriores reciben un número sin eliminar sus datos.
- Formato visible `LIL-000042`, sin truncar números mayores de seis cifras. Se muestra después del guardado y se incorpora al mensaje de WhatsApp. El UUID interno permanece como identificador de relaciones.
- La operación `prepare_order` devuelve la columna nueva automáticamente. Un reintento de la misma solicitud devuelve su número original. Los números son únicos, pero puede haber saltos por pruebas eliminadas o transacciones fallidas; no son números fiscales ni prueba de pago o aceptación.
- No cambia RLS, el guardado histórico ni la decisión de no listar el historial en la página del cliente.

Validaciones: migración aplicada en el remoto; prueba de historial con dos pedidos de números distintos y reintento concurrente con el mismo número; 9 pruebas unitarias aprobadas; lint y build aprobados. Navegador: enlace correcto, diseño móvil/escritorio y coincidencia entre el número mostrado y el mensaje de WhatsApp. Prueba SPA en desarrollo y build local.

En las pruebas se corrigió una espera del navegador: el mensaje capturado podía estar listo antes de que React mostrara el número. Ahora la comprobación espera el estado visible y limpia el resultado de la apertura anterior. No se enviaron mensajes reales.

Capturas: [Instagram móvil](../evidencias/redes-390.png), [Instagram escritorio](../evidencias/redes-1440.png), [pedido numerado](../evidencias/pedido-numerado-390.png). Los datos ficticios se limpian con el script existente. No se cambian las variables de Netlify; necesita desplegar la nueva versión.
