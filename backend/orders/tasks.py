import csv
from celery import shared_task
from django.core.mail import send_mail
from django.conf import settings
from .models import Order
import logging

logger = logging.getLogger(__name__)


@shared_task(bind=True, max_retries=3)
def process_csv_task(self, order_id):
    try:
        order = Order.objects.get(id=order_id)
        order.status = "PROCESSING"
        order.save()

        total_price = 0
        with open(order.file.path, newline="") as csvfile:
            reader = csv.DictReader(csvfile)
            for row in reader:
                if not all(key in row for key in ["product_name", "quantity", "price"]):
                    raise ValueError("Invalid CSV format")
                total_price += float(row["quantity"]) * float(row["price"])

        order.result = {"total_price": total_price}
        order.status = "DONE"
        order.save()

        send_confirmation_email.delay(order_id)
    except Exception as e:
        logger.error(f"Error processing order {order_id}: {str(e)}")
        order.status = "FAILED"
        order.save()
        self.retry(countdown=60)


@shared_task
def send_confirmation_email(order_id):
    order = Order.objects.get(id=order_id)
    subject = "Order Processing Completed"
    message = f'Your order {order_id} has been processed successfully. Total Price: {order.result["total_price"]}'
    send_mail(
        subject,
        message,
        settings.EMAIL_HOST_USER,
        [order.user.email],
        fail_silently=False,
    )
