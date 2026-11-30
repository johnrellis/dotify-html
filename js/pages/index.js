document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll("[id^=fave-]").forEach(checkbox => {
    checkbox.addEventListener('click', (event) => {
      const playlistName = event.target.id.replace('fave-', '');
      const isFavourite = event.target.checked;
      localStorage.setItem(playlistName, isFavourite);
    })
  });

  document.querySelectorAll("[id^=fave-]").forEach(checkbox => {
    const playlistName = checkbox.id.replace('fave-', '');
    const isFavourite = localStorage.getItem(playlistName) === 'true';
    console.log(`${playlistName} - is fave - ${isFavourite}`);
    checkbox.checked = isFavourite;
  });

});