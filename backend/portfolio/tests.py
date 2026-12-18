"""Tests for the portfolio JSON API."""
from django.test import SimpleTestCase

from portfolio.content import CONTENT, PHONE_NUMBERS
from portfolio.serializers import PhoneContactSerializer, PortfolioContentSerializer


class PortfolioApiTests(SimpleTestCase):
    def test_content_matches_serializer_schema(self) -> None:
        serializer = PortfolioContentSerializer(data=CONTENT)
        self.assertTrue(serializer.is_valid(), serializer.errors)

        response = self.client.get("/api/content/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response["X-Robots-Tag"], "noindex")
        self.assertEqual(
            response["Cache-Control"],
            "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
        )

        response_serializer = PortfolioContentSerializer(data=response.json())
        self.assertTrue(response_serializer.is_valid(), response_serializer.errors)

    def test_phone_numbers_never_appear_in_content_response(self) -> None:
        response = self.client.get("/api/content/")
        self.assertEqual(response.status_code, 200)
        body = response.content.decode("utf-8")
        for phone in PHONE_NUMBERS:
            self.assertNotIn(phone, body)
            self.assertNotIn(phone.lstrip("0"), body)

    def test_no_placeholder_markers_in_api_output(self) -> None:
        for method, path in (
            ("get", "/api/content/"),
            ("post", "/api/contact/phone/"),
            ("get", "/api/health/"),
        ):
            response = getattr(self.client, method)(path)
            self.assertEqual(response.status_code, 200)
            body = response.content.decode("utf-8")
            self.assertNotIn("TODO", body.upper())
            self.assertNotIn("[ADD", body.upper())

    def test_phone_endpoint_returns_both_numbers(self) -> None:
        response = self.client.post("/api/contact/phone/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response["Cache-Control"], "no-store")
        self.assertEqual(response["X-Robots-Tag"], "noindex")
        data = response.json()
        serializer = PhoneContactSerializer(data=data)
        self.assertTrue(serializer.is_valid(), serializer.errors)
        self.assertEqual(data["phones"], PHONE_NUMBERS)

    def test_health_endpoint(self) -> None:
        response = self.client.get("/api/health/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response["X-Robots-Tag"], "noindex")
        self.assertEqual(response.json(), {"status": "ok"})

    def test_wrong_http_methods_return_405(self) -> None:
        for method in ("post", "put", "patch", "delete"):
            self.assertEqual(
                getattr(self.client, method)("/api/content/").status_code, 405
            )
            self.assertEqual(
                getattr(self.client, method)("/api/health/").status_code, 405
            )

        for method in ("get", "put", "patch", "delete"):
            self.assertEqual(
                getattr(self.client, method)("/api/contact/phone/").status_code, 405
            )
