/**
 * SpecGuard AI — Dual File Upload & Input Controller
 */

export function bindFileUpload(inputEl, targetTextarea, onLoaded) {
  inputEl.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      targetTextarea.value = String(reader.result || '');
      if (onLoaded) onLoaded(file.name);
    };
    reader.readAsText(file, 'utf-8');
    inputEl.value = '';
  });
}
