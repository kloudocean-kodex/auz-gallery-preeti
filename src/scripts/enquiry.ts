const SERVICE_VALUES = [
  'photography',
  'floor-plans',
  'drone',
  'virtual-staging',
  'digital-declutter',
  'virtual-tour',
] as const;

const SERVICE_LABELS: Record<(typeof SERVICE_VALUES)[number], string> = {
  photography: 'Photography',
  'floor-plans': 'Floor plans',
  drone: 'Drone photography and video',
  'virtual-staging': 'Virtual staging',
  'digital-declutter': 'Digital declutter',
  'virtual-tour': 'Matterport 3D virtual tours',
};

function phoneOk(value: string) {
  const digits = value.replace(/[^\d+]/g, '');
  return /^(?:\+?61|0)[2-478]\d{8}$/.test(digits.replace(/\s/g, '')) || /^04\d{8}$/.test(digits);
}

function emailOk(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function initEnquiry() {
  const form = document.querySelector<HTMLFormElement>('[data-enquiry-form]');
  if (!form) return;
  const review = document.querySelector<HTMLElement>('[data-enquiry-review]');
  const summary = document.querySelector<HTMLElement>('[data-enquiry-summary]');
  const errors = document.querySelector<HTMLElement>('[data-error-summary]');
  const live = document.querySelector<HTMLElement>('[data-copy-live]');
  const emailLink = document.querySelector<HTMLAnchorElement>('[data-email-draft]');
  const waLink = document.querySelector<HTMLAnchorElement>('[data-whatsapp-draft]');
  if (!review || !summary || !errors || !emailLink || !waLink) return;

  const params = new URLSearchParams(window.location.search);
  const requested = params.get('service');
  if (requested && SERVICE_VALUES.includes(requested as (typeof SERVICE_VALUES)[number])) {
    const box = form.querySelector<HTMLInputElement>(`input[name="services"][value="${requested}"]`);
    if (box) box.checked = true;
  }

  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null;

  const collect = () => {
    const data = new FormData(form);
    const services = data.getAll('services').map(String);
    return {
      name: String(data.get('name') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      email: String(data.get('email') || '').trim(),
      suburb: String(data.get('suburb') || '').trim(),
      services,
      propertyType: String(data.get('propertyType') || '').trim(),
      address: String(data.get('address') || '').trim(),
      agency: String(data.get('agency') || '').trim(),
      size: String(data.get('size') || '').trim(),
      timing: String(data.get('timing') || '').trim(),
      notes: String(data.get('notes') || '').trim(),
    };
  };

  const validate = () => {
    const values = collect();
    const messages: string[] = [];
    form.querySelectorAll('.error').forEach((node) => node.remove());
    const add = (name: string, message: string) => {
      messages.push(message);
      const input = field(name);
      if (input) {
        const err = document.createElement('span');
        err.className = 'error';
        err.textContent = message;
        input.closest('label')?.append(err);
      }
    };
    if (!values.name) add('name', 'Enter your name.');
    if (!values.phone && !values.email) {
      messages.push('Enter a phone number or an email address.');
    }
    if (values.phone && !phoneOk(values.phone)) add('phone', 'Enter a valid Australian phone number.');
    if (values.email && !emailOk(values.email)) add('email', 'Enter a valid email address.');
    if (!values.suburb) add('suburb', 'Enter the suburb.');
    if (!values.services.length) messages.push('Select at least one service.');
    return { values, messages };
  };

  const summaryText = (values: ReturnType<typeof collect>) => {
    const lines = [
      `Name: ${values.name}`,
      values.phone ? `Phone: ${values.phone}` : '',
      values.email ? `Email: ${values.email}` : '',
      `Suburb: ${values.suburb}`,
      `Services: ${values.services.map((slug) => SERVICE_LABELS[slug as keyof typeof SERVICE_LABELS] || slug).join(', ')}`,
      values.propertyType ? `Property type: ${values.propertyType}` : '',
      values.address ? `Property address: ${values.address}` : '',
      values.agency ? `Agency: ${values.agency}` : '',
      values.size ? `Approximate size: ${values.size}` : '',
      values.timing ? `Preferred timing: ${values.timing}` : '',
      values.notes ? `Notes: ${values.notes}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const { values, messages } = validate();
    if (messages.length) {
      errors.hidden = false;
      errors.innerHTML = `<p>Please correct the following:</p><ul>${messages.map((item) => `<li>${item}</li>`).join('')}</ul>`;
      errors.focus();
      return;
    }
    errors.hidden = true;
    const text = summaryText(values);
    summary.innerHTML = text
      .split('\n')
      .map((line) => `<p>${line.replace(/</g, '&lt;')}</p>`)
      .join('');
    const subject = encodeURIComponent(`Shoot enquiry — ${values.suburb}`);
    const body = encodeURIComponent(text);
    emailLink.href = `mailto:auzgallery@gmail.com?subject=${subject}&body=${body}`;
    waLink.href = `https://wa.me/61476366537?text=${body}`;
    form.hidden = true;
    review.hidden = false;
    review.focus();
  });

  document.querySelector('[data-edit-details]')?.addEventListener('click', () => {
    review.hidden = true;
    form.hidden = false;
    field('name')?.focus();
  });

  document.querySelector('[data-copy-summary]')?.addEventListener('click', async () => {
    const text = summary.innerText;
    try {
      await navigator.clipboard.writeText(text);
      if (live) live.textContent = 'Summary copied.';
    } catch {
      if (live) live.textContent = 'Copy failed. Select the summary text and copy it manually.';
    }
  });
}

initEnquiry();
