FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

ENV DB_HOST=db
ENV DB_USER=admin
ENV DB_PASSWORD=admin123
ENV DB_NAME=ecommerce_db

ENV DJANGO_SECRET_KEY=django-insecure-$v=234567890abcdefghijklmnopqrstuvwxyz-super-secret-key!
ENV DJANGO_DEBUG=True

ENV DJANGO_SUPERUSER_USERNAME=admin
ENV DJANGO_SUPERUSER_EMAIL=admin@example.com
ENV DJANGO_SUPERUSER_PASSWORD=admin123

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt /app/
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

COPY . /app/

EXPOSE 8000

CMD ["sh", "-c", "until pg_isready -h $DB_HOST -U $DB_USER; do sleep 1; done && python manage.py migrate --noinput && python manage.py createsuperuser --noinput || true && gunicorn ecommerce_project.wsgi:application --bind 0.0.0.0:$PORT"]
