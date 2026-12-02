# 05 — Redirect del apex y rutas estáticas en CloudFront

**Estado** · Terraform preparado. Pendiente de revisar el plan y aplicar en AWS.

La integración regional de API Gateway redirige el apex solo en `/` y descarta la query. Una distribución de CloudFront para el apex reutiliza la validación DNS de ACM y la función de enrutado que usa `www`. La función devuelve un `301` al dominio canónico preservando la ruta y los parámetros de campaña. En `www` sirve las rutas `/work/<slug>` desde los archivos `.html` generados por Next y redirige las variantes con barra final o extensión.

## Despliegue

1. Revisar `terraform plan`. Debe crear la distribución y el certificado del apex, asociar la función y actualizar el alias DNS existente. La API y el certificado regional siguen activos durante el cambio de DNS.
2. Aplicar el plan. Desplegar la web con `CLOUDFRONT_DISTRIBUTION_ID` de **www** para invalidar las copias anteriores.
3. Comprobar los enlaces de abajo. Si es necesario revertir el alias del apex, el destino anterior está disponible en `aws_api_gateway_domain_name.redirect_custom_domain`. Conservar el CNAME de validación de ACM cuando se retire la infraestructura antigua mediante un cambio posterior.

```bash
curl -fsSI 'https://marotodiego.com/work/github-migration?utm_source=linkedin&utm_medium=post'
curl -fsSI 'https://www.marotodiego.com/work/github-migration?utm_source=linkedin'
curl -fsSI 'https://www.marotodiego.com/work/github-migration/'
curl -fsSI 'https://marotodiego.com/sitemap.xml'
```

La primera respuesta debe ser `301` al caso en `www` con ambos parámetros. La segunda debe ser `200`. Las dos últimas deben redirigir a sus URL en `www`, con la ruta del caso sin barra final.
