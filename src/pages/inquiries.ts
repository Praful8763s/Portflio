import { PROFILE } from '../data/portfolioData';
import { validateInquiryForm } from '../utils/portfolioLogic';
import { initSharedChrome } from '../utils/sharedChrome';

interface SavedInquiry {
  name: string;
  email: string;
  companyOrLocation: string;
  roleType: string;
  notes: string;
  sentAt: string;
}

const STORAGE_KEY = 'praful_sonwane_portfolio_inquiries_v1';

function loadInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

function saveInquiry(entry: SavedInquiry): void {
  try {
    const current = loadInquiries();
    const updated = [entry, ...current].slice(0, 5);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

function renderSavedInquiries(): void {
  const container = document.getElementById('recent-inquiries');
  if (!container) return;
  const list = loadInquiries();
  if (list.length === 0) {
    container.hidden = true;
    return;
  }
  container.hidden = false;
  container.innerHTML = `
    <div class="recent-label">Saved Drafts Sent From This Browser</div>
    ${list
      .map(
        (item) => `
        <div class="recent-item">
          <div>
            <strong>${item.name}</strong> · ${item.companyOrLocation} (${item.roleType})
          </div>
          <div class="recent-meta">${item.sentAt}</div>
        </div>
      `
      )
      .join('')}
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome();

  let selectedRoleType = 'Full-Time Full Stack Role';

  document.querySelectorAll<HTMLButtonElement>('[data-role-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedRoleType = btn.dataset.roleType || selectedRoleType;
      document.querySelectorAll('[data-role-type]').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
    });
  });

  const form = document.getElementById('inquiry-form') as HTMLFormElement | null;
  const errorEl = document.getElementById('inquiry-error');
  const successEl = document.getElementById('inquiry-success');
  const mailtoBtn = document.getElementById('inquiry-mailto-link') as HTMLAnchorElement | null;

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('inq-name') as HTMLInputElement | null)?.value || '';
    const email = (document.getElementById('inq-email') as HTMLInputElement | null)?.value || '';
    const companyOrLocation =
      (document.getElementById('inq-company') as HTMLInputElement | null)?.value || '';
    const notes = (document.getElementById('inq-notes') as HTMLTextAreaElement | null)?.value || '';

    const result = validateInquiryForm({
      name,
      email,
      companyOrLocation,
      roleType: selectedRoleType,
      notes,
    });

    if (!result.valid) {
      if (errorEl) {
        errorEl.textContent = result.error || 'Please check the required fields.';
        errorEl.hidden = false;
      }
      if (successEl) successEl.hidden = true;
      return;
    }

    if (errorEl) errorEl.hidden = true;
    saveInquiry({
      name: name.trim(),
      email: email.trim(),
      companyOrLocation: companyOrLocation.trim(),
      roleType: selectedRoleType,
      notes: notes.trim(),
      sentAt: new Date().toLocaleString(),
    });

    if (mailtoBtn) {
      const subject = encodeURIComponent(`[Portfolio Inquiry] ${selectedRoleType} — ${companyOrLocation.trim()}`);
      const body = encodeURIComponent(
        `Hi Praful,\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nCompany/Location: ${companyOrLocation.trim()}\nOpportunity: ${selectedRoleType}\n\n${notes.trim()}`
      );
      mailtoBtn.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    }

    if (successEl) {
      successEl.hidden = false;
    }
    form.reset();
    renderSavedInquiries();
  });

  // FAQ Accordion
  document.querySelectorAll<HTMLButtonElement>('[data-faq-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (panel) panel.hidden = expanded;
    });
  });

  renderSavedInquiries();
});
