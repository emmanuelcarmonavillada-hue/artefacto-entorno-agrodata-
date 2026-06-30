# Bitacora del artefacto - Semana 11

## Nombre del estudiante

tefavasquez407-web

## 1. Configuracion del entorno

| Accion | Resultado obtenido | Captura o evidencia |
|---|---|---|
| Abri el proyecto en VS Code | La carpeta `carpeta_estudiante/` quedo cargada correctamente. | Verificacion en el explorador del proyecto. |
| Ejecute `npm install` | Se instalaron las dependencias y se completo la configuracion local. | Terminal: instalacion finalizada sin errores. |
| Ejecute `npm run setup:libs` | Se creo la carpeta `vendor/` con las librerias requeridas. | Terminal: archivos copiados a `vendor/`. |
| Ejecute `npm run check` | El proyecto quedo sin archivos faltantes ni TODO pendientes. | Terminal: "No se encontraron TODO-ARTEFACTO pendientes." |
| Ejecute `npm run start` | El servidor de desarrollo respondio correctamente en `http://127.0.0.1:5173`. | Prueba HTTP local con codigo 200. |

## 2. Archivos revisados

| Archivo | Que contiene | Problema encontrado |
|---|---|---|
| `data/produccion_base.csv` | Registros base de produccion agricola. | Habia un valor cero que debia revisarse en la vista. |
| `data/datos_con_errores.csv` | Registros de produccion con errores intencionales. | Se detectaron cantidad negativa, cantidad no numerica, fecha vacia, unidad vacia, duplicado y otros avisos. |
| `data/inventario_base.json` | Inventario simple en formato JSON. | Tenia cantidad negativa, texto en cantidad y un producto vacio. |
| `js/validators.js` | Reglas de validacion para CSV y JSON. | Faltaban la regla de negativos y la deteccion de duplicados. |
| `js/reports.js` | Exportacion de reportes. | La exportacion PDF estaba pendiente. |

## 3. Problemas de integridad detectados

| Nro | Archivo | Registro o linea | Problema | Correccion propuesta |
|---|---|---|---|---|
| 1 | `data/datos_con_errores.csv` | Fila 1 | Cantidad negativa. | Cambiar a un valor positivo coherente. |
| 2 | `data/datos_con_errores.csv` | Fila 2 | Cantidad no numerica. | Sustituir el texto por un numero valido. |
| 3 | `data/datos_con_errores.csv` | Fila 3 | Fecha vacia. | Completar la fecha del registro. |
| 4 | `data/datos_con_errores.csv` | Fila 5 | Registro duplicado. | Conservar solo una fila o corregir la clave repetida. |
| 5 | `data/inventario_base.json` | `INV-004` | Producto vacio. | Escribir el nombre del producto. |

## 4. Mejoras aplicadas

| Archivo modificado | Cambio realizado | Por que mejora el sistema |
|---|---|---|
| `js/validators.js` | Se agrego la validacion de cantidades negativas y duplicados. | Mejora la deteccion automatica de problemas de integridad. |
| `js/reports.js` | Se implemento la exportacion PDF con jsPDF. | Permite entregar reportes en un formato mas profesional. |
| `js/ui.js` | Se ajusto la visualizacion de cantidades cero con `??`. | Evita ocultar valores validos como 0 en la tabla. |
| `data/datos_con_errores.csv` | Se corrigieron tres registros problemáticos. | Reduce ruido y deja casos utiles para diagnostico. |
| `data/inventario_base.json` | Se normalizaron datos invalidos y textos incorrectos. | Mejora la calidad del inventario y facilita el analisis. |
| `reportes/reporte_integridad.txt` | Se dejo un reporte de ejemplo con resultados. | Sirve como evidencia del analisis y del formato de salida. |

## 5. Conclusion

La actividad permitio practicar manejo de archivos, validacion de datos simples e interpretacion de errores de integridad. Tambien ayudo a entender como una mini solucion web puede organizar informacion, mostrar diagnosticos y generar evidencia util para entrega.
