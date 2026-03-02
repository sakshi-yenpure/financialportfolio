from django.db import models
from django.utils import timezone

SECTOR_CHOICES = [
    ("automobile", "Automobile"),
    ("banking", "Banking"),
    ("finance", "Finance"),
    ("hospitality", "Hospitality"),
    ("it", "IT"),
    ("companies", "Companies"),
]


class Portfolio(models.Model):
    pkey = models.SlugField(primary_key=True, max_length=50)
    name = models.CharField(max_length=120)
    sector = models.CharField(max_length=32, choices=SECTOR_CHOICES)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ["pkey"]

    def __str__(self):
        return self.name
