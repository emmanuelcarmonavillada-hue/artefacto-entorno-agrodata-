# README breve de entrega - AgroData Integridad Pro

## 1. Nombre del estudiante

tefavasquez407-web

## 2. Descripcion del artefacto

La web AgroData Integridad Pro analiza archivos CSV y JSON con datos agricolas, detecta problemas de integridad, muestra un resumen visual con tabla y grafico, y permite exportar reportes en TXT, JSON y PDF.

## 3. Tecnologias y librerias utilizadas

| Tecnologia o libreria | Funcion |
|---|---|
| HTML | Estructura la interfaz principal de la aplicacion. |
| CSS | Da estilos visuales, tarjetas, tablas y responsividad. |
| JavaScript | Carga datos, valida registros y genera reportes. |
| PapaParse | Lee y convierte los archivos CSV a objetos. |
| Chart.js | Crea el grafico de integridad de los datos. |
| SweetAlert2 | Muestra mensajes bonitos de exito, aviso y error. |
| Font Awesome | Agrega iconos a botones, tarjetas y etiquetas. |
| jsPDF | Exporta el reporte final en formato PDF. |

## 4. Como ejecutar el proyecto

Comandos utilizados:

```bash
npm install
npm run setup:libs
npm run check
npm run start
```

## 5. Errores encontrados

| Error | Archivo | Solucion aplicada |
|---|---|---|
| Faltaba validar cantidades negativas en la produccion. | js/validators.js | Se agrego la regla que marca error cuando la cantidad es menor que cero. |
| Faltaba detectar registros duplicados. | js/validators.js | Se implemento un Set con clave fecha+producto+responsable para marcar advertencia. |
| La exportacion PDF estaba pendiente. | js/reports.js | Se implemento exportPdf con jsPDF y salto de pagina simple. |
| Habia datos con cantidad negativa, texto y fecha vacia. | data/datos_con_errores.csv | Se corrigieron tres registros problematicos. |
| Habia valores invalidos en el inventario. | data/inventario_base.json | Se normalizaron cantidades y se dejaron solo los casos que sirven para diagnostico. |

## 6. Conclusiones

Aprendi a separar archivos por responsabilidad, a detectar errores de integridad en CSV y JSON, y a generar reportes utiles para documentar hallazgos. Tambien comprendi que una validacion bien hecha mejora la confianza en los datos y facilita el analisis tecnico.
