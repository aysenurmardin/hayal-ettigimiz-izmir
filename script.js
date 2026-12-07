const filters = document.querySelectorAll('[data-filter]');
const rows = document.querySelectorAll('[data-theme]');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filters.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
    rows.forEach((row) => {
      row.hidden = selected !== 'all' && !row.dataset.theme.split(' ').includes(selected);
    });
  });
});

const heading = document.querySelector('#title');
if (heading) {
  const episodes = new Map([
    ['park', ['Yaşam Hikâyeleri', 'Bir Mahallenin Park Hayali',
      'Bir mahalle sakininin gençliğinde hayal ettiği yeşil alanı ve bugünkü park deneyimini konu alan bölüm önerisi.', 0]],
    ['hayal', ['Hayal Kurmak Üzerine', 'İzmir’in Ekolojik Geleceği',
      'Yeşil alanlar ve çevre temizliği üzerinden geleceğin İzmir’ine dair beklentileri ele alan bölüm önerisi.', 2]],
    ['kusak', ['Aynı Soru, İki Kuşak', 'İki Kuşağın İzmir’i',
      'İki kuşağın gündelik çevre deneyimlerini ve geleceğe dair beklentilerini bir araya getiren bölüm önerisi.', 3]],
  ]);
  const requested = new URLSearchParams(location.search).get('bolum');
  const key = episodes.has(requested) ? requested : 'park';
  const [program, title, description, image] = episodes.get(key);
  heading.textContent = title;
  document.title = title + ' | Hayal Ettiğimiz İzmir';
  document.querySelector('#program').textContent = program;
  document.querySelector('#description').textContent = description;
  const cover = document.querySelector('#cover');
  cover.src = 'assets/gorsel-' + image + '.jpg';
  cover.alt = image === 0 ? 'Kültürpark’ın havadan görünümü' : '';
  if (image !== 0) document.querySelector('#credit').textContent = 'Program görseli · Proje moodboard’u / ara sunum';

  const related = document.querySelector('#related');
  related.replaceChildren();
  for (const [id, episode] of episodes) {
    if (id === key) continue;
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = 'bolum.html?bolum=' + id;
    link.textContent = episode[1];
    item.append(link);
    related.append(item);
  }
}
