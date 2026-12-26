/* مِداد — واجهة عربية أصلية مبنية على محرر editor.md (MIT). */
(function () {
  'use strict';

  var KEY = 'midad-draft-v1';
  var editor = null;
  var $ = function (id) { return document.getElementById(id); };

  function msg(t) {
    var el = $('msg');
    if (!t) { el.hidden = true; el.textContent = ''; return; }
    el.textContent = t; el.hidden = false;
  }

  function saved() {
    try { return localStorage.getItem(KEY) || ''; } catch (e) { console.error(e); return ''; }
  }
  function persist(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { console.error(e); }
  }

  editor = editormd('editor', {
    path: 'lib/',
    height: 520,
    watch: true,
    placeholder: 'اكتب هنا… استخدم # للعناوين، **عريض**، - للقوائم، [نص](رابط) للّينكات.',
    toolbarIcons: ['undo', 'redo', '|', 'bold', 'del', 'italic', '|', 'h1', 'h2', 'h3', '|',
                   'list-ul', 'list-ol', '|', 'quote', 'hr', '|', 'link', 'image', 'code', '|',
                   'watch', 'preview', 'fullscreen', '|', 'clear', 'help'],
    onload: function () {
      var draft = saved();
      if (draft) { this.setMarkdown(draft); }
      this.on('change', function () {
        try { persist(this.getValue()); } catch (e) { console.error(e); }
      });
    }
  });

  $('saveBtn').addEventListener('click', function () {
    var text = editor ? editor.getValue() : '';
    if (!text.trim()) { msg('مفيش حاجة تنزّلها — اكتب الأول.'); return; }
    msg('');
    var blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'midad.md';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  });

  $('openBtn').addEventListener('click', function () { $('fileInput').click(); });

  $('fileInput').addEventListener('change', function () {
    var f = this.files && this.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function (e) {
      try {
        editor.setMarkdown(String(e.target.result || ''));
        persist(editor.getValue());
        msg('اتفتح: ' + f.name);
      } catch (err) { console.error(err); msg('مش قادر أفتح الملف ده.'); }
    };
    r.onerror = function (err) { console.error(err); msg('مش قادر أقرا الملف ده.'); };
    r.readAsText(f, 'utf-8');
    this.value = '';
  });

  $('newBtn').addEventListener('click', function () {
    if (!editor) return;
    editor.setMarkdown('');
    persist('');
    msg('صفحة جديدة.');
  });

  var themeBtn = $('theme');
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('midad-theme'); } catch (e) { console.error(e); }
  if (savedTheme === 'dark') document.documentElement.classList.add('dark');
  themeBtn.addEventListener('click', function () {
    var dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('midad-theme', dark ? 'dark' : 'light'); } catch (e) { console.error(e); }
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function (e) { console.error(e); });
    });
  }
})();
