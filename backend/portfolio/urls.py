"""URL routes for the portfolio API."""
from django.urls import path

from portfolio.views import content_view, health_view, phone_contact_view

urlpatterns = [
    path("content/", content_view, name="portfolio-content"),
    path("contact/phone/", phone_contact_view, name="portfolio-phone"),
    path("health/", health_view, name="portfolio-health"),
]
