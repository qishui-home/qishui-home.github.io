const notice = document.querySelector('#notice');
let timer;
for (const button of document.querySelectorAll('[data-copy], [data-bookmark]')) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    const page = new URL(location.href);
    page.search = '';
    page.hash = '';
    const value = button.dataset.copy || page.href;
    try {
      await navigator.clipboard.writeText(value);
      clearTimeout(timer);
      notice.textContent = '已复制';
      timer = setTimeout(() => { notice.textContent = ''; }, 2000);
    } catch {
      window.prompt('长按或选中复制地址', value);
    }
  });
}
