-- Harmonise les réponses officielles en ligne avec le ton humain et prudent de V569.
update public.lancinet_knowledge
set content = 'Les capacités varient selon la gamme et la configuration. Le catalogue et les fiches techniques officielles présentent les informations disponibles. Pour un projet précis, l’équipe IM Énergie doit confirmer les caractéristiques applicables.', updated_at = now()
where locale = 'fr' and knowledge_key = 'capabilities' and status = 'validated';

update public.lancinet_knowledge
set content = 'Le prix et le délai dépendent notamment de la configuration, de la quantité, de la destination et des conditions du projet. L’équipe IM Énergie prépare une réponse adaptée après examen de la demande.', updated_at = now()
where locale = 'fr' and knowledge_key = 'pricing' and status = 'validated';

update public.lancinet_knowledge
set content = 'Les possibilités de livraison sont étudiées selon le pays, les équipements et les conditions du projet. La présence locale et les modalités d’intervention doivent être confirmées par l’équipe IM Énergie pour la destination concernée.', updated_at = now()
where locale = 'fr' and knowledge_key = 'delivery_presence' and status = 'validated';

update public.lancinet_knowledge
set content = 'Equipment capacities vary by range and configuration. The official catalogue and datasheets present the available information. For a specific project, the IM Energie team must confirm the applicable specifications.', updated_at = now()
where locale = 'en' and knowledge_key = 'capabilities' and status = 'validated';

update public.lancinet_knowledge
set content = 'Price and lead time depend on the configuration, quantity, destination and project conditions. The IM Energie team prepares an appropriate response after reviewing the request.', updated_at = now()
where locale = 'en' and knowledge_key = 'pricing' and status = 'validated';

update public.lancinet_knowledge
set content = 'Delivery options are assessed according to the country, equipment and project conditions. Local presence and intervention arrangements must be confirmed by the IM Energie team for the relevant destination.', updated_at = now()
where locale = 'en' and knowledge_key = 'delivery_presence' and status = 'validated';
