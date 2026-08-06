from django.db import models

class Product(models.Model):
    name = models.CharField(max_length=255)
    desc = models.TextField(verbose_name="Description")
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    stock = models.PositiveIntegerField(default=0)
    image = models.ImageField(upload_to='products/', blank=True, null=True)

    class Meta:
        ordering = ['id']

    def __str__(self):
        return self.name

    @property
    def description(self):
        """Backward-compatible alias for desc"""
        return self.desc
