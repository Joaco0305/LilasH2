-- Assign a unique permanent number to existing and future prepared requests.
-- Identity is allocated by PostgreSQL, including simultaneous requests.
alter table public.order_history
 add column order_number bigint generated always as identity;
alter table public.order_history
 add constraint order_history_order_number_key unique(order_number);
-- prepare_order already returns to_jsonb(order_history), including this new field.
-- Its idempotent retries therefore return the original number, not a new one.
