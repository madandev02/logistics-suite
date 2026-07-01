# Database Diagram

```mermaid
erDiagram
  ROLES ||--o{ USERS : assigns
  USERS ||--o{ PASSWORD_RESETS : issues
  USERS ||--o{ ORDERS : creates
  CLIENTS ||--o{ ORDERS : places
  WAREHOUSES ||--o{ ORDERS : fulfills
  PRODUCT_CATEGORIES ||--o{ PRODUCTS : groups
  PRODUCTS ||--o{ ORDER_ITEMS : requested_in
  ORDERS ||--o{ ORDER_ITEMS : contains
  ORDERS ||--o{ DELIVERIES : fulfilled_by
  DRIVERS ||--o{ DELIVERIES : assigned_to
  VEHICLES ||--o{ DELIVERIES : uses
  DRIVERS ||--o{ VEHICLES : assigned_driver
  PRODUCTS ||--o{ INVENTORY_MOVEMENTS : tracked_in
  WAREHOUSES ||--o{ INVENTORY_MOVEMENTS : stores
  USERS ||--o{ ACTIVITY_LOG : records
```