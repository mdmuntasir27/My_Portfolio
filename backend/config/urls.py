"""URL configuration for config project."""
from django.urls import include, path

urlpatterns = [
    path("api/", include("portfolio.urls")),
]
