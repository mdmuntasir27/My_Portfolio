"""
Django settings for the stateless portfolio JSON API.

No database, sessions, cookies, admin, or CSRF are used.
"""
import os
from pathlib import Path
from urllib.parse import urlparse

from django.core.management.utils import get_random_secret_key

BASE_DIR = Path(__file__).resolve().parent.parent

DEBUG = os.environ.get("DJANGO_DEBUG") == "1"

# Nothing is signed or persisted in cookies/sessions; fallback is safe without env vars.
SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY") or get_random_secret_key()


def _build_allowed_hosts() -> list[str]:
    hosts: list[str] = ["localhost", "127.0.0.1", ".vercel.app"]

    site_url = os.environ.get("SITE_URL", "").strip()
    if site_url:
        parsed = urlparse(site_url if "://" in site_url else f"https://{site_url}")
        if parsed.hostname:
            hosts.append(parsed.hostname)

    for vercel_host_var in ("VERCEL_PROJECT_PRODUCTION_URL", "VERCEL_URL"):
        vercel_host = os.environ.get(vercel_host_var, "").strip()
        if vercel_host:
            parsed = urlparse(
                vercel_host if "://" in vercel_host else f"https://{vercel_host}"
            )
            if parsed.hostname:
                hosts.append(parsed.hostname)

    extra_hosts = os.environ.get("DJANGO_ALLOWED_HOSTS", "")
    for item in extra_hosts.split(","):
        cleaned = item.strip()
        if cleaned:
            hosts.append(cleaned)

    # Preserve order while deduplicating.
    return list(dict.fromkeys(hosts))


ALLOWED_HOSTS = _build_allowed_hosts()

INSTALLED_APPS = [
    "rest_framework",
    "portfolio",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
    "portfolio.middleware.ApiRobotsNoIndexMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES: list[dict[str, object]] = []

WSGI_APPLICATION = "config.wsgi.application"

# Stateless read-only portfolio API: no database is used.
DATABASES: dict[str, dict[str, object]] = {}

LANGUAGE_CODE = "en-us"
TIME_ZONE = "Asia/Dhaka"
USE_I18N = False
USE_TZ = True

REST_FRAMEWORK = {
    "DEFAULT_RENDERER_CLASSES": [
        "rest_framework.renderers.JSONRenderer",
    ],
    "DEFAULT_AUTHENTICATION_CLASSES": [],
    "DEFAULT_PERMISSION_CLASSES": [],
    "UNAUTHENTICATED_USER": None,
}

# Security headers for API responses.
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = "DENY"
SECURE_REFERRER_POLICY = "strict-origin-when-cross-origin"
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
