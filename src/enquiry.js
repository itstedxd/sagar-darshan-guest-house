const form = document.querySelector('[data-enquiry]');

if (form) {
  const { arrival, departure, room } = form.elements;
  const draft = form.querySelector('[data-draft]');
  const openDraft = form.querySelector('[data-open-draft]');
  const status = form.querySelector('[data-enquiry-status]');
  const localDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
  });
  const parts = Object.fromEntries(localDate.formatToParts().map(({ type, value }) => [type, value]));
  arrival.min = `${parts.year}-${parts.month}-${parts.day}`;

  function updateDepartureMin() {
    const next = new Date(`${arrival.value || arrival.min}T00:00:00Z`);
    next.setUTCDate(next.getUTCDate() + 1);
    departure.min = Number.isNaN(next.getTime()) ? arrival.min : next.toISOString().slice(0, 10);
  }

  const requestedRoom = new URLSearchParams(location.search).get('room');
  if (Array.from(room.options).some((option) => option.value === requestedRoom)) room.value = requestedRoom;
  updateDepartureMin();
  form.hidden = false;

  form.addEventListener('input', () => {
    updateDepartureMin();
    draft.hidden = true;
    openDraft.removeAttribute('href');
    status.textContent = '';
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const guest = data.get('guest').trim();
    if (!guest) {
      status.textContent = 'Enter your name before preparing the draft.';
      form.elements.guest.focus();
      return;
    }
    const body = [
      'Please let me know whether a room is available at Sagar Darshan Guest House.', '',
      `Name: ${guest}`, `Check-in: ${arrival.value}`, `Check-out: ${departure.value}`,
      `Room preference: ${room.selectedOptions[0].textContent}`, `Guests: ${data.get('guests')}`,
      ...(data.get('notes').trim() ? ['', `Additional information: ${data.get('notes').trim()}`] : []),
    ].join('\r\n');
    openDraft.href = `mailto:${form.dataset.recipient}?subject=${encodeURIComponent('Sagar Darshan Guest House stay enquiry')}&body=${encodeURIComponent(body)}`;
    draft.hidden = false;
    openDraft.focus();
    status.textContent = 'Draft prepared. Open your email app to review and send it.';
  });
}
