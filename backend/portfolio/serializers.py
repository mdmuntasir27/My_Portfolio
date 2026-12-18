"""
Plain DRF serializers (no ModelSerializer) to validate and serialize content.py.

Any schema mismatch or typo in content.py fails loudly in tests and validation.
"""
from rest_framework import serializers


class LanguageSerializer(serializers.Serializer):
    name = serializers.CharField(min_length=1)
    proficiency = serializers.CharField(min_length=1)


class ProfileSerializer(serializers.Serializer):
    name = serializers.CharField(min_length=1)
    monogram = serializers.CharField(min_length=1, max_length=4)
    headline = serializers.CharField(min_length=1)
    intro = serializers.CharField(min_length=1)
    open_to = serializers.CharField(min_length=1)
    location = serializers.CharField(min_length=1)
    email = serializers.EmailField()
    linkedin = serializers.URLField()
    github = serializers.URLField()
    photo_url = serializers.CharField(allow_null=True, allow_blank=False)
    quick_facts = serializers.ListField(
        child=serializers.CharField(min_length=1), allow_empty=False
    )
    languages = LanguageSerializer(many=True, allow_empty=False)


class TeachingSerializer(serializers.Serializer):
    role = serializers.CharField(min_length=1)
    course = serializers.CharField(min_length=1)
    institution = serializers.CharField(min_length=1)
    period = serializers.CharField(min_length=1)
    bullets = serializers.ListField(
        child=serializers.CharField(min_length=1), allow_empty=False
    )
    courses_can_teach = serializers.ListField(
        child=serializers.CharField(min_length=1), allow_empty=False
    )
    academic_capabilities = serializers.ListField(
        child=serializers.CharField(min_length=1), allow_empty=False
    )
    teaching_philosophy = serializers.CharField(min_length=1)


class ResearchItemSerializer(serializers.Serializer):
    id = serializers.SlugField()
    title = serializers.CharField(min_length=1)
    label = serializers.ChoiceField(
        choices=["Undergraduate thesis", "Research project"]
    )
    institution = serializers.CharField(allow_null=True, allow_blank=False)
    problem = serializers.CharField(min_length=1)
    approach = serializers.CharField(min_length=1)
    evaluation = serializers.CharField(min_length=1)
    stack = serializers.ListField(
        child=serializers.CharField(min_length=1), allow_empty=False
    )
    github_url = serializers.URLField(allow_null=True)


class ResearchSectionSerializer(serializers.Serializer):
    items = ResearchItemSerializer(many=True, allow_empty=False)
    interests = serializers.ListField(
        child=serializers.CharField(min_length=1), allow_empty=False
    )


class ProjectSerializer(serializers.Serializer):
    id = serializers.SlugField()
    title = serializers.CharField(min_length=1)
    category = serializers.ChoiceField(
        choices=["Research", "Backend & APIs", "Full-stack", "Systems"]
    )
    label = serializers.CharField(min_length=1)
    featured = serializers.BooleanField()
    summary = serializers.CharField(min_length=1)
    highlights = serializers.ListField(
        child=serializers.CharField(min_length=1), allow_empty=False
    )
    tech = serializers.ListField(
        child=serializers.CharField(min_length=1), allow_empty=False
    )
    live_url = serializers.URLField(allow_null=True)
    github_url = serializers.URLField(allow_null=True)


class ExperienceSerializer(serializers.Serializer):
    role = serializers.CharField(min_length=1)
    organization = serializers.CharField(min_length=1)
    location = serializers.CharField(min_length=1)
    period = serializers.CharField(min_length=1)
    bullets = serializers.ListField(
        child=serializers.CharField(min_length=1), allow_empty=False
    )


class EducationSerializer(serializers.Serializer):
    degree = serializers.CharField(min_length=1)
    institution = serializers.CharField(min_length=1)
    location = serializers.CharField(min_length=1)
    period = serializers.CharField(min_length=1)
    status = serializers.CharField(min_length=1)
    grade = serializers.CharField(allow_null=True, allow_blank=False)


class SkillGroupSerializer(serializers.Serializer):
    group = serializers.CharField(min_length=1)
    items = serializers.ListField(
        child=serializers.CharField(min_length=1), allow_empty=False
    )


class CertificationSerializer(serializers.Serializer):
    title = serializers.CharField(min_length=1)
    issuer = serializers.CharField(min_length=1)


class PortfolioContentSerializer(serializers.Serializer):
    profile = ProfileSerializer()
    about = serializers.CharField(min_length=1)
    teaching = TeachingSerializer()
    research = ResearchSectionSerializer()
    projects = ProjectSerializer(many=True, allow_empty=False)
    experience = ExperienceSerializer(many=True, allow_empty=False)
    education = EducationSerializer(many=True, allow_empty=False)
    skills = SkillGroupSerializer(many=True, allow_empty=False)
    certifications = CertificationSerializer(many=True, allow_empty=False)


class PhoneContactSerializer(serializers.Serializer):
    phones = serializers.ListField(
        child=serializers.RegexField(regex=r"^\d{10,15}$"),
        min_length=2,
        max_length=2,
    )
