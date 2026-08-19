# V539 — Badges CRM synchronisés FR / EN

- Le site lit `model`, `slug`, `status` et `is_published` depuis `public.catalogue_products`.
- Correspondance principale : `catalogue_products.model` = `IME_PRODUCTS.reference`.
- `active` : aucun badge.
- `new` : NOUVEAU / NEW.
- `updated` : MIS À JOUR / UPDATED.
- `hot` : PRODUIT PHARE / HOT.
- `custom` : SUR MESURE / CUSTOM.
- `on_request` : SUR DEMANDE / ON REQUEST.
- `legacy` : ANCIENNE GÉNÉRATION / LEGACY.
- `discontinued` : PLUS DISPONIBLE / DISCONTINUED.

## Supabase
Exécuter `SUPABASE_V539_BADGES_PUBLICS.sql` pour autoriser la lecture publique de tous les produits publiés, y compris les produits arrêtés.

Le produit doit avoir `is_published = true` dans le CRM pour que son statut soit visible sur le site public.
