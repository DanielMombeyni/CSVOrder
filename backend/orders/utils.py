import csv
from rest_framework.exceptions import ValidationError


def validate_csv(file):
    try:
        with open(file.path, newline="") as csvfile:
            reader = csv.DictReader(csvfile)
            required_fields = {"product_name", "quantity", "price"}
            if not all(field in reader.fieldnames for field in required_fields):
                raise ValidationError(
                    "CSV must contain product_name, quantity, and price columns."
                )
            for row in reader:
                float(row["quantity"])
                float(row["price"])
    except Exception as e:
        raise ValidationError(f"Invalid CSV file: {str(e)}")
