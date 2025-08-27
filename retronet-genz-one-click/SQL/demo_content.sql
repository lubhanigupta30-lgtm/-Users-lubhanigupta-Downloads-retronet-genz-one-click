-- Insert admin user and demo posts
insert into profiles (id, handle, bio, verified)
values
  ('11111111-1111-1111-1111-111111111111', 'RetroAdmin', 'Official demo account for RetroNet Gen-Z 🚀', true);

insert into posts (user_id, title, body, image_url, song_url, privacy)
values
  ('11111111-1111-1111-1111-111111111111', 'Welcome to RetroNet!', 'This is the first post of RetroNet Gen-Z 🎉', 'images/welcome.png', null, 'public'),
  ('11111111-1111-1111-1111-111111111111', 'Moodboard Vibes', 'Check out my favorite Y2K GIFs and images!', 'images/mood1.png', null, 'public'),
  ('11111111-1111-1111-1111-111111111111', 'Gen-Z Banger', 'Listen to this classic track!', null, 'https://open.spotify.com/embed/track/6rqhFgbbKwnb9MLmUQDhG6', 'public');

insert into mood_pins (user_id, src, type)
values
  ('11111111-1111-1111-1111-111111111111', 'images/mood1.png', 'img'),
  ('11111111-1111-1111-1111-111111111111', 'images/mood2.gif', 'gif'),
  ('11111111-1111-1111-1111-111111111111', 'images/mood3.png', 'img');
