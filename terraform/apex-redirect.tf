# Keep the regional API Gateway during the DNS cutover. ACM uses the same DNS
# validation record for this domain and AWS account in both regions.
resource "aws_acm_certificate" "apex_cloudfront" {
  provider          = aws.cloudfront
  domain_name       = var.domain_name
  validation_method = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_acm_certificate_validation" "apex_cloudfront" {
  provider                = aws.cloudfront
  certificate_arn         = aws_acm_certificate.apex_cloudfront.arn
  validation_record_fqdns = [for record in aws_route53_record.redirect_cert_validation : record.fqdn]
}

resource "aws_cloudfront_distribution" "apex_redirect" {
  aliases = [var.domain_name]
  enabled = true
  # Only an A alias points here; enable IPv6 together with an AAAA record.
  is_ipv6_enabled = false
  comment         = "Redirect marotodiego.com to www"
  price_class     = "PriceClass_All"

  # CloudFront requires an origin. The viewer request function answers apex
  # requests at the edge, so this distribution needs no S3 access grant.
  origin {
    domain_name = aws_s3_bucket.portfolio.bucket_regional_domain_name
    origin_id   = "portfolio-s3"
  }

  default_cache_behavior {
    allowed_methods        = ["GET", "HEAD"]
    cached_methods         = ["GET", "HEAD"]
    target_origin_id       = "portfolio-s3"
    viewer_protocol_policy = "allow-all"
    cache_policy_id        = aws_cloudfront_cache_policy.portfolio_cache.id

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.portfolio_routes.arn
    }
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    acm_certificate_arn      = aws_acm_certificate_validation.apex_cloudfront.certificate_arn
    ssl_support_method       = "sni-only"
    minimum_protocol_version = "TLSv1.2_2021"
  }
}
