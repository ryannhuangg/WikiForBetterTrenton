-- Remove photo posts whose picture is already a wiki article's lead image (they showed twice on the Photos page).
-- Run once in the Supabase SQL editor. Any 'photo:<path>' reference to a removed post is pointed at the
-- article's image URL instead, or dropped from a gallery whose lead image is that same picture.
-- Storage files stay, so pending article submissions that use them from the photo bank still approve.
begin;
do $$
declare r record;
begin
  for r in
    select m.path, w.img_src from (values
      ('seed-00-_Hill_section_of_Trenton__New_Jersey.jpg','protected-bike-lane'),
      ('seed-04-e_Toll_Bridge_-_Lower_Trenton_Bridge.jpg','trenton-makes-sign'),
      ('seed-08-arrack_Street_in_Trenton__New_Jersey.JPG','adaptive-reuse'),
      ('seed-11-kside_section_of_Trenton__New_Jersey.jpg','setback'),
      ('seed-15-_next_to_the_Trenton_Satellite_OMF_2.jpg','light-rail'),
      ('seed-17-n_Trenton__Mercer_County__New_Jersey.jpg','floodplain'),
      ('seed-22-quare_section_of_Trenton__New_Jersey.jpg','historic-district'),
      ('seed-23-Trenton_Station__17047335261_.jpg','transit-oriented-development'),
      ('seed-25-In_and_Out_Club_Trenton.JPG','corner-bars-and-zoning'),
      ('seed-27-n_Trenton__Mercer_County__New_Jersey.jpg','muddy-paths-in-riverside-parks')
    ) m(path, aid) join public.wiki_articles w on w.id = m.aid and w.img_src is not null
  loop
    update public.wiki_articles set photos = array_remove(photos, 'photo:' || r.path)
      where img_src = r.img_src;
    update public.wiki_articles set photos = array_replace(photos, 'photo:' || r.path, r.img_src)
      where img_src is distinct from r.img_src and 'photo:' || r.path = any(photos);
    update public.wiki_articles
      set body = (select array_agg(replace(b, 'photo:' || r.path, r.img_src) order by i) from unnest(body) with ordinality t(b, i))
      where array_to_string(body, chr(10)) like '%photo:' || r.path || '%';
    update public.meetings set body = replace(body, 'photo:' || r.path, r.img_src)
      where body like '%photo:' || r.path || '%';
    update public.article_submissions set extra = array_replace(extra, 'photo:' || r.path, r.img_src)
      where 'photo:' || r.path = any(extra);
    delete from public.submissions where photo_path = r.path;
  end loop;
end $$;
commit;
