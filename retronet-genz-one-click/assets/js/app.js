const SUPABASE_URL = 'https://yourproject.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key';
const supabase = supabaseJs.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('theme-dark');
});

async function showAuth() {
  const authSection = document.getElementById('auth-section');
  authSection.innerHTML = `<button id='login-btn'>Login</button> <button id='signup-btn'>Sign Up</button>`;
  document.getElementById('login-btn').onclick = async () => {
    const email = prompt('Email:'), password = prompt('Password:');
    await supabase.auth.signInWithPassword({email, password});
    renderFeed();
  };
  document.getElementById('signup-btn').onclick = async () => {
    const email = prompt('Email:'), password = prompt('Password:'), handle = prompt('Handle:');
    const { data, error } = await supabase.auth.signUp({ email, password });
    if(error) return alert(error.message);
    await supabase.from('profiles').insert([{id:data.user.id, handle}]);
    renderFeed();
  };
}

async function renderFeed() {
  const feedSection = document.getElementById('feed');
  const { data: posts } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
  feedSection.innerHTML = posts.map(p => `<div class='post'><h3>${p.title}</h3><p>${p.body}</p>${p.image_url?`<img src='${p.image_url}' />`:''}${p.song_url?`<iframe src='${p.song_url}' width='100%' height='80'></iframe>`:''}</div>`).join('');
}

showAuth();
renderFeed();