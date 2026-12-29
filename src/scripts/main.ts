const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function qs<T extends Element>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector(selector);
}

function qsa<T extends Element>(selector: string, root: ParentNode = document): T[] {
  return [...root.querySelectorAll<T>(selector)];
}

function initServices() {
  const button = qs<HTMLButtonElement>('[data-services-button]');
  const panel = qs<HTMLElement>('[data-services-panel]');
  if (!button || !panel) return;

  const setOpen = (open: boolean) => {
    button.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('is-open', open);
  };

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  button.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
  document.addEventListener('click', (event) => {
    if (!panel.contains(event.target as Node) && event.target !== button) setOpen(false);
  });
}

function trapFocus(container: HTMLElement, event: KeyboardEvent) {
  if (event.key !== 'Tab') return;
  const focusable = qsa<HTMLElement>(
    'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
    container,
  ).filter((el) => !el.hasAttribute('hidden'));
  if (!focusable.length) return;
  const first = focusable[0]!;
  const last = focusable[focusable.length - 1]!;
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function initMobileMenu() {
  const openBtn = qs<HTMLButtonElement>('[data-menu-button]');
  const closeBtn = qs<HTMLButtonElement>('[data-menu-close]');
  const panel = qs<HTMLElement>('[data-mobile-nav]');
  if (!openBtn || !panel) return;
  let lastFocus: HTMLElement | null = null;

  const setOpen = (open: boolean) => {
    panel.hidden = !open;
    panel.classList.toggle('is-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      lastFocus = document.activeElement as HTMLElement;
      closeBtn?.focus();
    } else {
      (lastFocus ?? openBtn).focus();
    }
  };

  openBtn.addEventListener('click', () => setOpen(true));
  closeBtn?.addEventListener('click', () => setOpen(false));
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
    trapFocus(panel, event);
  });
}

function initCompare() {
  qsa<HTMLElement>('[data-compare]').forEach((root) => {
    const range = qs<HTMLInputElement>('[data-compare-range]', root);
    const after = qs<HTMLElement>('[data-compare-after]', root);
    const handle = qs<HTMLElement>('[data-compare-handle]', root);
    if (!range || !after || !handle) return;

    const apply = (value: number) => {
      const clamped = Math.max(0, Math.min(100, value));
      range.value = String(clamped);
      range.setAttribute('aria-valuenow', String(clamped));
      after.style.clipPath = `inset(0 0 0 ${clamped}%)`;
      handle.style.left = `${clamped}%`;
    };

    range.addEventListener('input', () => apply(Number(range.value)));
    root.parentElement?.querySelectorAll<HTMLButtonElement>('[data-compare-set]').forEach((button) => {
      button.addEventListener('click', () => apply(Number(button.dataset.compareSet)));
    });

    const onPointer = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      apply(((event.clientX - rect.left) / rect.width) * 100);
    };
    root.addEventListener('pointerdown', (event) => {
      root.setPointerCapture(event.pointerId);
      onPointer(event);
    });
    root.addEventListener('pointermove', (event) => {
      if (root.hasPointerCapture(event.pointerId)) onPointer(event);
    });
  });
}

type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  full: boolean;
  width: number;
  height: number;
};

function visibleGalleryItems(): HTMLElement[] {
  return qsa<HTMLElement>('[data-gallery-item]').filter((item) => !item.closest('[hidden]'));
}

function initLightbox() {
  const dialog = qs<HTMLDialogElement>('[data-lightbox]');
  if (!dialog) return;
  const image = qs<HTMLImageElement>('[data-lightbox-image]', dialog);
  const caption = qs<HTMLElement>('[data-lightbox-caption]', dialog);
  const stage = qs<HTMLElement>('[data-lightbox-stage]', dialog);
  const fullBtn = qs<HTMLButtonElement>('[data-lightbox-full]', dialog);
  const closeBtn = qs<HTMLButtonElement>('[data-lightbox-close]', dialog);
  if (!image || !caption || !stage || !fullBtn || !closeBtn) return;

  let items: GalleryItem[] = [];
  let index = 0;
  let opener: HTMLElement | null = null;
  let full = false;

  const render = () => {
    const item = items[index];
    if (!item) return;
    image.src = item.src;
    image.alt = item.alt;
    image.width = item.width;
    image.height = item.height;
    caption.textContent = item.caption;
    fullBtn.hidden = !item.full;
    full = false;
    stage.classList.remove('lightbox-full');
    image.style.maxWidth = `min(100%, ${item.width}px)`;
    fullBtn.textContent = 'View full size';
  };

  const open = (start: number, trigger: HTMLElement) => {
    const nodes = visibleGalleryItems();
    items = nodes.map((node) => ({
      src: node.dataset.fullSrc || node.querySelector('img')?.currentSrc || '',
      alt: node.querySelector('img')?.alt || '',
      caption: node.dataset.caption || '',
      full: node.dataset.fullSize === 'true',
      width: Number(node.dataset.width || 0),
      height: Number(node.dataset.height || 0),
    }));
    index = start;
    opener = trigger;
    render();
    dialog.showModal();
    closeBtn.focus();
  };

  qsa<HTMLElement>('[data-gallery-open]').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest<HTMLElement>('[data-gallery-item]');
      const nodes = visibleGalleryItems();
      const start = item ? nodes.indexOf(item) : 0;
      open(Math.max(0, start), button);
    });
  });

  const close = () => {
    dialog.close();
    opener?.focus();
  };

  closeBtn.addEventListener('click', close);
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
  qs<HTMLButtonElement>('[data-lightbox-prev]', dialog)?.addEventListener('click', () => {
    index = (index - 1 + items.length) % items.length;
    render();
  });
  qs<HTMLButtonElement>('[data-lightbox-next]', dialog)?.addEventListener('click', () => {
    index = (index + 1) % items.length;
    render();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      index = (index - 1 + items.length) % items.length;
      render();
    }
    if (event.key === 'ArrowRight') {
      index = (index + 1) % items.length;
      render();
    }
    trapFocus(dialog, event);
  });
  fullBtn.addEventListener('click', () => {
    const item = items[index];
    if (!item) return;
    full = !full;
    stage.classList.toggle('lightbox-full', full);
    image.style.maxWidth = full ? `${item.width}px` : `min(100%, ${item.width}px)`;
    fullBtn.textContent = full ? 'Fit to view' : 'View full size';
  });
}

function initPortfolio() {
  const buttons = qsa<HTMLButtonElement>('[data-filter]');
  const status = qs<HTMLElement>('[data-filter-status]');
  if (!buttons.length) return;

  const apply = (category: string, push: boolean) => {
    const valid = ['photography', 'drone', 'floor-plans', 'digital-declutter'];
    const current = valid.includes(category) ? category : 'all';
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === current)));
    qsa<HTMLElement>('[data-collection]').forEach((section) => {
      const match = current === 'all' || section.dataset.collection === current;
      section.hidden = !match;
    });
    const count = visibleGalleryItems().length;
    if (status) status.textContent = `${count} ${count === 1 ? 'image' : 'images'} shown`;
    const url = new URL(window.location.href);
    if (current === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', current);
    if (push) history.pushState({ category: current }, '', url);
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => apply(button.dataset.filter || 'all', true));
  });
  window.addEventListener('popstate', () => {
    const category = new URL(window.location.href).searchParams.get('category') || 'all';
    apply(category, false);
  });
  apply(new URL(window.location.href).searchParams.get('category') || 'all', false);
}

function initLegacyFragment() {
  if (window.location.hash === '#AirBnB&HolidayRental12') {
    history.replaceState(null, '', '#short-stay');
    const target = document.getElementById('short-stay');
    target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}

initServices();
initMobileMenu();
initCompare();
initLightbox();
initPortfolio();
initLegacyFragment();

if (document.querySelector('[data-enquiry-form]')) {
  void import('./enquiry.ts');
}
