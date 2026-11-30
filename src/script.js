document.addEventListener('click', async function(e) { const b = e.target
    .closest('[data-copy]'); if (!b) return; const code = b.parentElement
    .querySelector('code'); try { if (!navigator.clipboard) throw Error();
    await navigator.clipboard.writeText(code.textContent);
    b.textContent = 'Copied!'; } catch (err) { const r = document
      .createRange();
    r.selectNodeContents(code); const s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
    b.textContent = 'Code selected'; } setTimeout(function() { b
      .textContent = 'Copy code' }, 1800); });
