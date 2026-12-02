/**
 * Relational MySQL Database Architecture Specification
 * Ready for Node.js + Express + Sequelize/Prisma/Knex backend implementation.
 */
export const DATABASE_SCHEMA = {
  users: ['id', 'full_name', 'email', 'phone', 'password_hash', 'role_id', 'avatar_url', 'loyalty_points', 'is_active', 'created_at'],
  roles_permissions: ['id', 'role_name', 'permissions_json', 'description'],
  categories: ['id', 'name', 'slug', 'description', 'image_url', 'display_order', 'is_active'],
  products: ['id', 'category_id', 'name', 'slug', 'description', 'base_price', 'image_url', 'gallery_json', 'dietary_tags_json', 'prep_time_mins', 'is_available', 'is_featured', 'is_bestseller', 'rating', 'review_count'],
  product_variations: ['id', 'product_id', 'type', 'label', 'price_delta', 'is_default'],
  ingredients: ['id', 'name', 'unit', 'allergen_flag', 'cost_per_unit'],
  inventory: ['id', 'ingredient_id', 'stock_quantity', 'low_stock_threshold', 'last_restocked_at', 'usage_log_json'],
  orders: ['id', 'order_number', 'user_id', 'order_type', 'status', 'subtotal', 'discount_amount', 'delivery_fee', 'tax_amount', 'total_amount', 'coupon_code', 'delivery_address_json', 'special_instructions', 'rider_id', 'created_at', 'updated_at'],
  order_items: ['id', 'order_id', 'product_id', 'product_name', 'quantity', 'unit_price', 'selected_size', 'selected_toppings_json', 'item_notes'],
  payments: ['id', 'order_id', 'method', 'gateway_provider', 'tokenized_reference', 'amount', 'currency', 'status', 'paid_at'],
  coupons: ['id', 'code', 'discount_type', 'discount_value', 'min_order_amount', 'max_uses', 'used_count', 'expires_at', 'is_active'],
  reservations: ['id', 'reservation_code', 'user_id', 'customer_name', 'customer_phone', 'customer_email', 'table_id', 'booking_date', 'booking_time', 'guest_count', 'occasion', 'notes', 'status'],
  tables: ['id', 'table_number', 'capacity', 'zone', 'status'],
  reviews: ['id', 'user_id', 'product_id', 'order_id', 'rating', 'comment', 'is_verified', 'created_at'],
  addresses: ['id', 'user_id', 'label', 'street_address', 'area', 'city', 'postal_code', 'instructions', 'is_default'],
  delivery_staff: ['id', 'user_id', 'vehicle_type', 'license_plate', 'is_available', 'completed_deliveries', 'rating'],
  notifications: ['id', 'user_id', 'title', 'message', 'channel', 'is_read', 'created_at'],
  expenses: ['id', 'category', 'title', 'amount', 'expense_date', 'recorded_by', 'notes'],
  loyalty_points: ['id', 'user_id', 'order_id', 'points_delta', 'reason', 'created_at'],
};

