from django.db import models
from django.utils import timezone

class Stock(models.Model):
    id = models.BigAutoField(primary_key=True)
    portfolio = models.ForeignKey(
        "portfolio.Portfolio",
        to_field="pkey",
        related_name="stocks",
        on_delete=models.CASCADE,
    )
    name = models.CharField(max_length=120)
    ticker = models.CharField(max_length=16, unique=True)
    pe_ratio = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    discount_ratio = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    created_at = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ["ticker"]

    def __str__(self):
        return f"{self.ticker} - {self.name}"
