const DUE = new Date('2026-05-01T18:00:00Z');

/**
 * Returns a friendly time-remaining string and a CSS class name
 * based on how far away (or past) the due date is.
 * @returns {{ text: string, cls: string }}
 */
function friendlyRemaining() {
  const diffMs   = DUE - Date.now();
  const diffMins = Math.round(diffMs / 60000);
  const absMin   = Math.abs(diffMins);

  if (absMin < 2) return { text: 'Due now!', cls: 'overdue' };

  if (diffMins < 0) {
    if (absMin < 60) {
      return { text: `Overdue by ${absMin} min${absMin !== 1 ? 's' : ''}`, cls: 'overdue' };
    }
    const h = Math.floor(absMin / 60);
    if (h < 24) {
      return { text: `Overdue by ${h} hour${h !== 1 ? 's' : ''}`, cls: 'overdue' };
    }
    const d = Math.floor(h / 24);
    return { text: `Overdue by ${d} day${d !== 1 ? 's' : ''}`, cls: 'overdue' };
  }

  if (diffMins < 60) {
    return { text: `Due in ${diffMins} min${diffMins !== 1 ? 's' : ''}`, cls: 'soon' };
  }
  const h = Math.floor(diffMins / 60);
  if (h < 24) {
    return { text: `Due in ${h} hour${h !== 1 ? 's' : ''}`, cls: 'soon' };
  }
  if (h < 48) {
    return { text: 'Due tomorrow', cls: 'soon' };
  }
  const d = Math.floor(h / 24);
  return { text: `Due in ${d} days`, cls: d <= 7 ? 'soon' : 'fine' };
}

/**
 * Updates the time-remaining element in the DOM.
 */
function updateRemaining() {
  const el = document.getElementById('time-remaining-el');
  if (!el) return;
  const { text, cls } = friendlyRemaining();
  el.textContent = text;
  el.className   = cls;
}

// Run immediately, then refresh every 60 seconds
updateRemaining();
setInterval(updateRemaining, 60000);

//Checkbox toggle

const checkbox    = document.getElementById('todo-complete');
const title       = document.querySelector('[data-testid="test-todo-title"]');
const statusBadge = document.querySelector('[data-testid="test-todo-status"]');

checkbox.addEventListener('change', function () {
  if (this.checked) {
    title.classList.add('done');
    statusBadge.textContent = 'Done';
    statusBadge.className   = 'status-done';
    statusBadge.setAttribute('aria-label', 'Status: Done');
  } else {
    title.classList.remove('done');
    statusBadge.textContent = 'In Progress';
    statusBadge.className   = 'status-in-progress';
    statusBadge.setAttribute('aria-label', 'Status: In Progress');
  }
});
