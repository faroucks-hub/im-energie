alter table public.lancinet_knowledge
  add column if not exists knowledge_key text;

update public.lancinet_knowledge set knowledge_key = 'role'
where locale = 'fr' and title = 'Rôle de Lancinet';
update public.lancinet_knowledge set knowledge_key = 'activity'
where locale = 'fr' and title = 'Activité IM Énergie';
update public.lancinet_knowledge set knowledge_key = 'products'
where locale = 'fr' and title = 'Produits et fiches techniques';
update public.lancinet_knowledge set knowledge_key = 'capabilities'
where locale = 'fr' and title = 'Capacités des équipements';
update public.lancinet_knowledge set knowledge_key = 'delivery_presence'
where locale = 'fr' and title = 'Livraison et implantation';
update public.lancinet_knowledge set knowledge_key = 'pricing'
where locale = 'fr' and title = 'Prix disponibilité et délais';
update public.lancinet_knowledge set knowledge_key = 'compliance'
where locale = 'fr' and title = 'Garanties normes et certifications';

update public.lancinet_knowledge set knowledge_key = 'role'
where locale = 'en' and title = 'Lancinet role';
update public.lancinet_knowledge set knowledge_key = 'capabilities'
where locale = 'en' and title = 'Equipment capacities';
update public.lancinet_knowledge set knowledge_key = 'delivery_presence'
where locale = 'en' and title = 'Delivery and local presence';

insert into public.lancinet_knowledge (title, content, locale, family, status, knowledge_key)
select 'IM Energie activity',
       'IM Energie is an industrial energy solutions facilitator. The company structures requirements and mobilizes the solutions and manufacturing partners suited to each project.',
       'en', 'company', 'validated', 'activity'
where not exists (select 1 from public.lancinet_knowledge where locale = 'en' and knowledge_key = 'activity' and status = 'validated');

insert into public.lancinet_knowledge (title, content, locale, family, status, knowledge_key)
select 'Products and datasheets',
       'The official catalogue presents industrial UPS systems, industrial inverters, rectifiers, battery chargers, BESS systems, converters, STS systems and EV charging solutions. Specifications must be checked in the corresponding official catalogue or datasheet.',
       'en', 'products', 'validated', 'products'
where not exists (select 1 from public.lancinet_knowledge where locale = 'en' and knowledge_key = 'products' and status = 'validated');

insert into public.lancinet_knowledge (title, content, locale, family, status, knowledge_key)
select 'Prices availability and lead times',
       'Prices, stock, availability and lead times depend on the configuration, quantity, destination and project conditions. They must be confirmed by the IM Energie team.',
       'en', 'commercial', 'validated', 'pricing'
where not exists (select 1 from public.lancinet_knowledge where locale = 'en' and knowledge_key = 'pricing' and status = 'validated');

insert into public.lancinet_knowledge (title, content, locale, family, status, knowledge_key)
select 'Warranties standards and certifications',
       'Warranties, standards, certifications and available documents depend on the product range, manufacturer and configuration. Only the official documents applicable to the product can confirm them.',
       'en', 'compliance', 'validated', 'compliance'
where not exists (select 1 from public.lancinet_knowledge where locale = 'en' and knowledge_key = 'compliance' and status = 'validated');

create unique index if not exists lancinet_knowledge_validated_key_idx
  on public.lancinet_knowledge (locale, knowledge_key)
  where status = 'validated' and knowledge_key is not null;

create index if not exists lancinet_knowledge_key_lookup_idx
  on public.lancinet_knowledge (knowledge_key, locale, status);
