-- IME Site V539 — lecture publique des statuts produits publiés
-- Nécessaire pour afficher aussi le badge DISCONTINUED / PLUS DISPONIBLE.

drop policy if exists "catalogue_public_read_products" on public.catalogue_products;
create policy "catalogue_public_read_products"
on public.catalogue_products
for select
to anon
using (is_published = true);
