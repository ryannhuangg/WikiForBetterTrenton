-- Tags on wiki articles and article submissions. Run in the Supabase SQL editor.
begin;
alter table public.wiki_articles add column if not exists tags text[] not null default '{}';
alter table public.wiki_articles drop constraint if exists wiki_articles_tags_check;
alter table public.wiki_articles add constraint wiki_articles_tags_check check (cardinality(tags) <= 5);

alter table public.article_submissions add column if not exists tags text[] not null default '{}';
alter table public.article_submissions drop constraint if exists article_submissions_tags_check;
alter table public.article_submissions add constraint article_submissions_tags_check check (cardinality(tags) <= 5);

-- Starter tags for the existing articles (matches photo tags so tag pages mix both).
update public.wiki_articles set tags = t.tags from (values
  ('complete-streets',            array['sidewalks','bike lanes','crosswalks']),
  ('curb-extension',              array['sidewalks','crosswalks','traffic']),
  ('road-diet',                   array['traffic','bike lanes','route 29']),
  ('protected-bike-lane',         array['bike lanes','traffic']),
  ('footbridge',                  array['assunpink creek','accessibility']),
  ('load-rating',                 array['landmark','delaware river','traffic']),
  ('mixed-use',                   array['downtown','storefronts','housing']),
  ('setback',                     array['residential','housing']),
  ('adaptive-reuse',              array['historic','chambersburg','housing']),
  ('bus-rapid-transit',           array['bus','traffic']),
  ('headway',                     array['bus','rail']),
  ('light-rail',                  array['rail','river line']),
  ('transit-oriented-development',array['rail','trenton transit center','housing']),
  ('pocket-park',                 array['vacant lot','street trees']),
  ('green-infrastructure',        array['stormwater','street trees','flooding']),
  ('floodplain',                  array['flooding','riverfront','the island']),
  ('zoning',                      array['housing','residential']),
  ('variance',                    array['residential','housing']),
  ('historic-district',           array['historic','mill hill','residential'])
) as t(id, tags) where public.wiki_articles.id = t.id;

update public.article_submissions set tags = array['landmark','delaware river'] where id = '5c000000-0000-4000-8000-000000000001' and status = 'pending';
update public.article_submissions set tags = array['storefronts','chambersburg'] where id = '5c000000-0000-4000-8000-000000000002' and status = 'pending';
commit;
