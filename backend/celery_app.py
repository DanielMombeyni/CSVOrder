from celery import Celery
import os
from django.conf import settings

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "csvorder.settings")

app = Celery("csvorder")
app.config_from_object("django.conf:settings", namespace="CELERY")
app.autodiscover_tasks()
