"""Read-only JSON API views for portfolio content, phone reveal, and health."""
from rest_framework.decorators import api_view
from rest_framework.request import Request
from rest_framework.response import Response

from portfolio.content import CONTENT, PHONE_NUMBERS
from portfolio.serializers import PhoneContactSerializer, PortfolioContentSerializer


@api_view(["GET"])
def content_view(request: Request) -> Response:
    """Return validated portfolio content excluding phone numbers."""
    serializer = PortfolioContentSerializer(data=CONTENT)
    serializer.is_valid(raise_exception=True)
    response = Response(serializer.data)
    response["Cache-Control"] = (
        "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400"
    )
    return response


@api_view(["POST"])
def phone_contact_view(request: Request) -> Response:
    """Return phone numbers on explicit POST request with no-store caching."""
    serializer = PhoneContactSerializer(data={"phones": PHONE_NUMBERS})
    serializer.is_valid(raise_exception=True)
    response = Response(serializer.data)
    response["Cache-Control"] = "no-store"
    return response


@api_view(["GET"])
def health_view(request: Request) -> Response:
    """Simple stateless liveness endpoint."""
    response = Response({"status": "ok"})
    response["Cache-Control"] = "no-store"
    return response
