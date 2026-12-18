"""Middleware for API-wide HTTP response headers."""
from collections.abc import Callable

from django.http import HttpRequest, HttpResponse


class ApiRobotsNoIndexMiddleware:
    """Attach X-Robots-Tag: noindex to every /api/ response."""

    def __init__(self, get_response: Callable[[HttpRequest], HttpResponse]) -> None:
        self.get_response = get_response

    def __call__(self, request: HttpRequest) -> HttpResponse:
        response = self.get_response(request)
        if request.path.startswith("/api/"):
            response["X-Robots-Tag"] = "noindex"
        return response
