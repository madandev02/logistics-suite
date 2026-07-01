INSERT INTO roles (name, description) VALUES
  ('Administrator', 'Full access to the platform'),
  ('Operations Manager', 'Manages operations, orders, and reports'),
  ('Dispatcher', 'Assigns deliveries and coordinates drivers'),
  ('Warehouse Employee', 'Handles inventory and warehouse workflows'),
  ('Driver', 'Views assigned deliveries and status updates');

INSERT INTO users (full_name, email, password_hash, role_name) VALUES
  ('Ava Martinez', 'admin@logistics-suite.com', crypt('Admin123!', gen_salt('bf')), 'Administrator'),
  ('Mateo Silva', 'operations@logistics-suite.com', crypt('Admin123!', gen_salt('bf')), 'Operations Manager'),
  ('Daniel Brooks', 'dispatch@logistics-suite.com', crypt('Admin123!', gen_salt('bf')), 'Dispatcher'),
  ('Sofia Reynolds', 'warehouse@logistics-suite.com', crypt('Admin123!', gen_salt('bf')), 'Warehouse Employee'),
  ('Lucas Bennett', 'driver@logistics-suite.com', crypt('Admin123!', gen_salt('bf')), 'Driver');

INSERT INTO product_categories (name) VALUES
  ('Consumer Electronics'),
  ('Automotive Parts'),
  ('Cold Chain'),
  ('Industrial Supplies');

INSERT INTO clients (company_name, contact_person, phone, email, address, city, country, status, notes) VALUES
  ('Northline Retail Group', 'Elena Torres', '+1 305 555 0101', 'elena.torres@northline.com', '42 Biscayne Blvd', 'Miami', 'United States', 'active', 'Priority customer with weekly replenishment'),
  ('Andes Medical Supply', 'Ricardo Funes', '+54 11 5555 1200', 'logistics@andesmedical.com', 'Av. Corrientes 1440', 'Buenos Aires', 'Argentina', 'active', 'Requires temperature-controlled handling'),
  ('Harbor Foods Co.', 'Mia Chen', '+1 415 555 0142', 'mia.chen@harborfoods.com', '980 Embarcadero', 'San Francisco', 'United States', 'active', 'Uses recurring monthly shipments'),
  ('Atlas Construction', 'Hugo Martins', '+34 91 555 0980', 'hugo.martins@atlasconstruccion.es', 'Calle Alcalá 88', 'Madrid', 'Spain', 'inactive', 'Seasonal procurement pattern');

INSERT INTO warehouses (warehouse_name, location, capacity, manager, current_occupancy, products_stored) VALUES
  ('South Logistics Hub', 'Miami, FL', 12000, 'Sofia Reynolds', 8450, 84),
  ('Rivergate Distribution Center', 'Buenos Aires', 9800, 'Camila Gomez', 6325, 71),
  ('Pacifica Cold Store', 'San Francisco, CA', 5400, 'Noah Patel', 4280, 37),
  ('Central Freight Depot', 'Madrid', 11000, 'Diego Herrera', 7120, 66);

INSERT INTO products (sku, barcode, product_name, category_id, weight_kg, dimensions, description, current_stock, minimum_stock, status) VALUES
  ('ELE-1001', '8400001000012', 'Wireless Barcode Scanner', (SELECT id FROM product_categories WHERE name = 'Consumer Electronics'), 1.20, '18 x 8 x 6 cm', 'Handheld scanner for warehouse intake and picking', 126, 40, 'active'),
  ('AUTO-2034', '8400001000029', 'Heavy Duty Brake Pad Kit', (SELECT id FROM product_categories WHERE name = 'Automotive Parts'), 7.80, '34 x 28 x 12 cm', 'OEM compatible brake pads for fleet maintenance', 54, 30, 'active'),
  ('COLD-7710', '8400001000036', 'Insulated Vaccine Carrier', (SELECT id FROM product_categories WHERE name = 'Cold Chain'), 4.50, '45 x 30 x 28 cm', 'Temperature-sensitive delivery container', 18, 25, 'low_stock'),
  ('IND-4420', '8400001000043', 'Industrial Stretch Film', (SELECT id FROM product_categories WHERE name = 'Industrial Supplies'), 2.40, '50 x 50 x 25 cm', 'High-strength film for pallet protection', 220, 60, 'active');

INSERT INTO drivers (photo_url, full_name, license_number, phone, email, status, availability, performance_score, assigned_deliveries) VALUES
  ('https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80', 'Carlos Vega', 'DL-774219', '+1 786 555 0129', 'carlos.vega@logistics-suite.com', 'available', 'available', 98, 4),
  ('https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80', 'Priya Nair', 'DL-219770', '+1 786 555 0192', 'priya.nair@logistics-suite.com', 'on_delivery', 'busy', 96, 3),
  ('https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80', 'Ethan Cole', 'DL-551384', '+1 786 555 0118', 'ethan.cole@logistics-suite.com', 'available', 'available', 94, 2);

INSERT INTO vehicles (vehicle_type, plate_number, brand, model, capacity_kg, fuel_type, status, maintenance_date, assigned_driver_id) VALUES
  ('Box Truck', 'LS-4421', 'Ford', 'Transit 350', 3200, 'Diesel', 'available', CURRENT_DATE + INTERVAL '18 days', (SELECT id FROM drivers WHERE license_number = 'DL-774219')),
  ('Van', 'LS-7732', 'Mercedes-Benz', 'Sprinter', 1800, 'Diesel', 'in_transit', CURRENT_DATE + INTERVAL '9 days', (SELECT id FROM drivers WHERE license_number = 'DL-219770')),
  ('Refrigerated Truck', 'LS-9088', 'Isuzu', 'N-Series', 2500, 'Hybrid', 'maintenance', CURRENT_DATE + INTERVAL '4 days', NULL);

INSERT INTO orders (order_number, client_id, warehouse_id, destination, priority, delivery_date, status, notes, created_by) VALUES
  ('ORD-20260701-001', (SELECT id FROM clients WHERE company_name = 'Northline Retail Group'), (SELECT id FROM warehouses WHERE warehouse_name = 'South Logistics Hub'), 'Northline Retail Flagship - Miami', 'high', CURRENT_DATE + 1, 'pending', 'Replenishment order for weekend demand', (SELECT id FROM users WHERE email = 'operations@logistics-suite.com')),
  ('ORD-20260701-002', (SELECT id FROM clients WHERE company_name = 'Andes Medical Supply'), (SELECT id FROM warehouses WHERE warehouse_name = 'Rivergate Distribution Center'), 'Andes Medical Fulfillment Center - Buenos Aires', 'urgent', CURRENT_DATE, 'in_progress', 'Cold chain delivery with strict timing', (SELECT id FROM users WHERE email = 'dispatch@logistics-suite.com')),
  ('ORD-20260701-003', (SELECT id FROM clients WHERE company_name = 'Harbor Foods Co.'), (SELECT id FROM warehouses WHERE warehouse_name = 'Pacifica Cold Store'), 'Harbor Foods - San Francisco', 'medium', CURRENT_DATE + 2, 'completed', 'Weekly grocery replenishment', (SELECT id FROM users WHERE email = 'operations@logistics-suite.com'));

INSERT INTO order_items (order_id, product_id, quantity, unit_weight_kg) VALUES
  ((SELECT id FROM orders WHERE order_number = 'ORD-20260701-001'), (SELECT id FROM products WHERE sku = 'ELE-1001'), 12, 1.20),
  ((SELECT id FROM orders WHERE order_number = 'ORD-20260701-001'), (SELECT id FROM products WHERE sku = 'IND-4420'), 10, 2.40),
  ((SELECT id FROM orders WHERE order_number = 'ORD-20260701-002'), (SELECT id FROM products WHERE sku = 'COLD-7710'), 4, 4.50),
  ((SELECT id FROM orders WHERE order_number = 'ORD-20260701-003'), (SELECT id FROM products WHERE sku = 'AUTO-2034'), 6, 7.80);

INSERT INTO deliveries (order_id, driver_id, vehicle_id, status, departure_time, arrival_time, delivery_notes) VALUES
  ((SELECT id FROM orders WHERE order_number = 'ORD-20260701-001'), (SELECT id FROM drivers WHERE license_number = 'DL-774219'), (SELECT id FROM vehicles WHERE plate_number = 'LS-4421'), 'pending', NULL, NULL, 'Dispatch scheduled for 09:00'),
  ((SELECT id FROM orders WHERE order_number = 'ORD-20260701-002'), (SELECT id FROM drivers WHERE license_number = 'DL-219770'), (SELECT id FROM vehicles WHERE plate_number = 'LS-7732'), 'delayed', CURRENT_TIMESTAMP - INTERVAL '2 hours', NULL, 'Traffic delay on coastal route'),
  ((SELECT id FROM orders WHERE order_number = 'ORD-20260701-003'), (SELECT id FROM drivers WHERE license_number = 'DL-774219'), (SELECT id FROM vehicles WHERE plate_number = 'LS-4421'), 'delivered', CURRENT_TIMESTAMP - INTERVAL '1 day', CURRENT_TIMESTAMP - INTERVAL '18 hours', 'Delivered and signed by warehouse supervisor');

INSERT INTO notifications (type, title, body, is_read) VALUES
  ('new_order', 'New high-priority order', 'Northline Retail Group placed a replenishment order for tomorrow.', FALSE),
  ('low_stock', 'Low stock alert', 'Insulated Vaccine Carrier has dropped below minimum stock.', FALSE),
  ('delivery_delay', 'Delivery delayed', 'Buenos Aires medical delivery is delayed by traffic conditions.', FALSE),
  ('maintenance', 'Vehicle maintenance reminder', 'Refrigerated Truck LS-9088 is due for service in four days.', TRUE);

INSERT INTO activity_log (entity_type, entity_id, action, summary, actor_id) VALUES
  ('order', (SELECT id::text FROM orders WHERE order_number = 'ORD-20260701-001'), 'created', 'Order ORD-20260701-001 was created for Northline Retail Group', (SELECT id FROM users WHERE email = 'operations@logistics-suite.com')),
  ('delivery', (SELECT id::text FROM deliveries LIMIT 1), 'updated', 'Delivery status changed to delayed', (SELECT id FROM users WHERE email = 'dispatch@logistics-suite.com')),
  ('inventory', (SELECT id::text FROM products WHERE sku = 'COLD-7710'), 'adjusted', 'Stock decreased for the insulated vaccine carrier', (SELECT id FROM users WHERE email = 'warehouse@logistics-suite.com'));