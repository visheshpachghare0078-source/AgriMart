alter table public.orders
  add column if not exists payment_method text not null default 'credit_debit_card'
    check (payment_method in (
      'cash_on_delivery', 'upi', 'credit_debit_card', 'net_banking', 'wallet'
    ));

create or replace function public.create_marketplace_order_with_payment(
  p_items jsonb,
  p_shipping jsonb,
  p_payment_method text
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_order jsonb;
begin
  if auth.uid() is null then
    raise exception 'Sign in before placing an order.';
  end if;
  if p_payment_method is null or p_payment_method not in (
    'cash_on_delivery', 'upi', 'credit_debit_card', 'net_banking', 'wallet'
  ) then
    raise exception 'Choose a supported payment method.';
  end if;

  v_order := public.create_marketplace_order(p_items, p_shipping);

  update public.orders
  set payment_method = p_payment_method
  where id = (v_order->>'id')::uuid
    and buyer_id = auth.uid();
  if not found then
    raise exception 'Could not save the selected payment method.';
  end if;

  return v_order || jsonb_build_object('paymentMethod', p_payment_method);
end;
$$;

revoke all on function public.create_marketplace_order_with_payment(jsonb, jsonb, text)
  from public, anon;
grant execute on function public.create_marketplace_order_with_payment(jsonb, jsonb, text)
  to authenticated;
