# API Documentation

## Base URL

`/api/v1`

## Authentication

- `POST /auth/login`
- `POST /auth/logout`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`
- `GET /auth/me`

## Core resources

- `GET /dashboard/summary`
- `GET /dashboard/activity`
- `GET /clients`
- `GET /products`
- `GET /warehouses`
- `GET /inventory/movements`
- `GET /orders`
- `GET /deliveries`
- `GET /drivers`
- `GET /vehicles`
- `GET /reports/overview`
- `GET /notifications`
- `GET /search?q=`

## Response shape

All endpoints return JSON in a consistent format:

```json
{
  "success": true,
  "message": "Request completed",
  "data": {}
}
```