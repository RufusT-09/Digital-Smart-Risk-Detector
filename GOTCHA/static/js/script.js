document.addEventListener('DOMContentLoaded', () => {
  // 1. Tab switching (workspace and results views)
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');
      if (!targetId) return;

      const tabGroup = btn.parentElement;
      if (tabGroup) {
        tabGroup.querySelectorAll('.tab-btn').forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
      }
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const container = tabGroup?.nextElementSibling?.classList.contains('workspace-card')
        ? tabGroup.nextElementSibling
        : document;

      container.querySelectorAll('.tab-panel').forEach((panel) => {
        if (panel.id === targetId) {
          panel.classList.add('active');
        } else if (tabGroup?.classList.contains('report-tabs') && panel.id.startsWith('rep-')) {
          panel.classList.remove('active');
        } else if (!tabGroup?.classList.contains('report-tabs') && panel.id.startsWith('tab-')) {
          panel.classList.remove('active');
        }
      });
    });
  });

  // 2. Drag-and-drop PDF upload
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('pdf-file');
  const dropFileName = document.getElementById('drop-file-name');

  const updateFileLabel = (file) => {
    if (!dropFileName) return;
    if (!file) {
      dropFileName.textContent = 'Drop your PDF here, or click to browse';
      return;
    }
    const kb = (file.size / 1024).toFixed(1);
    dropFileName.textContent = `${file.name} (${kb} KB)`;
  };

  if (dropZone && fileInput) {
    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInput.click();
      }
    });
    fileInput.addEventListener('change', () => updateFileLabel(fileInput.files?.[0]));

    ['dragenter', 'dragover'].forEach((evt) => {
      dropZone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      dropZone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
      });
    });
    dropZone.addEventListener('drop', (e) => {
      const files = e.dataTransfer?.files;
      if (files && files.length > 0) {
        const file = files[0];
        if (!file.name.toLowerCase().endsWith('.pdf')) {
          dropFileName.textContent = 'Only .pdf files are supported.';
          return;
        }
        const dt = new DataTransfer();
        dt.items.add(file);
        fileInput.files = dt.files;
        updateFileLabel(file);
      }
    });
  }

  // 3. Word counter & sample loaders
  const docTextarea = document.getElementById('document-text');
  const docTitleInput = document.getElementById('text-title');
  const wordCounter = document.getElementById('word-counter');
  const clearBtn = document.getElementById('clear-text-btn');

  const updateWordCount = () => {
    if (!docTextarea || !wordCounter) return;
    const text = docTextarea.value.trim();
    const count = text ? text.split(/\s+/).length : 0;
    wordCounter.textContent = `${count.toLocaleString()} words`;
  };

  docTextarea?.addEventListener('input', updateWordCount);
  clearBtn?.addEventListener('click', () => {
    if (docTextarea) docTextarea.value = '';
    if (docTitleInput) docTitleInput.value = '';
    updateWordCount();
  });

  document.querySelectorAll('.btn-sample[data-sample-text]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (docTitleInput) docTitleInput.value = btn.getAttribute('data-sample-title') || '';
      if (docTextarea) docTextarea.value = btn.getAttribute('data-sample-text') || '';
      updateWordCount();
    });
  });

  // Permission preset buttons
  document.querySelectorAll('.perm-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      const typeSelect = document.getElementById('decision-type');
      const titleInput = document.getElementById('perm-title');
      const textInput = document.getElementById('permission-text');
      if (typeSelect) typeSelect.value = btn.getAttribute('data-type') || 'App Permission';
      if (titleInput) titleInput.value = btn.getAttribute('data-title') || '';
      if (textInput) textInput.value = btn.getAttribute('data-text') || '';
    });
  });

  // Compare sample pair loader
  const loadCompareBtn = document.getElementById('load-compare-sample');
  loadCompareBtn?.addEventListener('click', () => {
    const titleA = document.getElementById('title-a');
    const textA = document.getElementById('text-a');
    const titleB = document.getElementById('title-b');
    const textB = document.getElementById('text-b');
    if (titleA) titleA.value = loadCompareBtn.getAttribute('data-title-a') || '';
    if (textA) textA.value = loadCompareBtn.getAttribute('data-text-a') || '';
    if (titleB) titleB.value = loadCompareBtn.getAttribute('data-title-b') || '';
    if (textB) textB.value = loadCompareBtn.getAttribute('data-text-b') || '';
  });

  // 4. Form submission loading overlay
  const loadingOverlay = document.getElementById('loading-overlay');
  document.querySelectorAll('.analysis-form').forEach((form) => {
    form.addEventListener('submit', () => {
      loadingOverlay?.classList.remove('hidden');
    });
  });

  // 5. Evidence search filter on results page
  const evidenceSearch = document.getElementById('evidence-search');
  evidenceSearch?.addEventListener('input', () => {
    const query = evidenceSearch.value.trim().toLowerCase();
    document.querySelectorAll('.evidence-card').forEach((card) => {
      const haystack = card.getAttribute('data-search') || '';
      card.classList.toggle('hidden', Boolean(query) && !haystack.includes(query));
    });
  });

  // 6. Ask GOTCHA interactive Q&A
  const reportContainer = document.querySelector('[data-report-id]');
  const reportId = reportContainer?.getAttribute('data-report-id') || '';
  const askForm = document.getElementById('ask-form');
  const askInput = document.getElementById('ask-input');
  const askSubmit = document.getElementById('ask-submit');
  const askError = document.getElementById('ask-error');
  const askHistory = document.getElementById('ask-history');

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const submitQuestion = async (question) => {
    if (!question || !reportId || !askHistory) return;
    askError?.classList.add('hidden');
    if (askSubmit) askSubmit.disabled = true;
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, report_id: reportId }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not answer your question.');
      }

      const quotesHtml = (data.supporting_quotes || [])
        .map(
          (sq) =>
            `<p class="evidence-mini"><strong>[${escapeHtml(sq.source_ref)}]</strong> "${escapeHtml(sq.quote)}" (${sq.verified_in_document ? 'matched' : 'check original'})</p>`
        )
        .join('');

      const item = document.createElement('div');
      item.className = 'inner-panel';
      item.innerHTML = `
        <p><strong>${escapeHtml(data.question)}</strong></p>
        <p class="prose" style="margin-top:0.45rem">${escapeHtml(data.answer)}</p>
        ${quotesHtml}
        ${data.uncertainty_note ? `<p class="muted-small" style="margin-top:0.45rem"><em>${escapeHtml(data.uncertainty_note)}</em></p>` : ''}
      `;
      askHistory.prepend(item);
      if (askInput) askInput.value = '';
    } catch (err) {
      if (askError) {
        askError.textContent = err instanceof Error ? err.message : 'Unable to reach Ask GOTCHA.';
        askError.classList.remove('hidden');
      }
    } finally {
      if (askSubmit) askSubmit.disabled = false;
    }
  };

  askForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    submitQuestion(askInput?.value.trim() || '');
  });

  document.querySelectorAll('.ask-suggestion').forEach((btn) => {
    btn.addEventListener('click', () => {
      submitQuestion(btn.getAttribute('data-question') || '');
    });
  });
});
