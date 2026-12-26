const button = document.querySelector('#load');
const input = document.querySelector('#token');
const results = document.querySelector('#results');
const message = document.querySelector('#message');
const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
button.addEventListener('click', async () => {
  button.disabled = true; button.textContent = 'Loading…'; message.textContent = '';
  try {
    const response = await fetch('/api/admin/inquiries', { headers: { Authorization: `Bearer ${input.value}` } });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Could not load inquiries.');
    results.innerHTML = data.inquiries.length ? data.inquiries.map((item) => `<article><div class="card-head"><div><span class="tag">${escapeHtml(item.category)}</span><h2>${escapeHtml(item.name)}</h2><a href="mailto:${encodeURIComponent(item.email)}">${escapeHtml(item.email)}</a></div><time>${new Date(item.createdAt).toLocaleDateString()}</time></div><p>${escapeHtml(item.description)}</p><div class="meta"><span>${escapeHtml(item.company || 'Independent')}</span><span>${escapeHtml(item.timeline)}</span><span>${escapeHtml(item.budget)}</span><strong>${escapeHtml(item.status)}</strong></div></article>`).join('') : '<div class="empty">No inquiries yet.</div>';
  } catch (error) { results.innerHTML = ''; message.textContent = error.message; message.className = 'error'; }
  finally { button.disabled = false; button.textContent = 'View inquiries'; }
});
