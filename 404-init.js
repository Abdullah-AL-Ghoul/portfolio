(function () {
      const dict = {
        en: {
          title: 'Page not found',
          desc: "The page you're looking for doesn't exist or has been moved. Let's get you back on track.",
          home: 'Back to home',
          contact: 'Contact me',
          langHint: 'Switch language to Arabic'
        },
        ar: {
          title: 'الصفحة غير موجودة',
          desc: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها. خلّنا نوصلك للمسار الصحيح.',
          home: 'العودة للرئيسية',
          contact: 'تواصل معي',
          langHint: 'تبديل اللغة إلى الإنجليزية'
        }
      };
      let stored = '';
      try { stored = localStorage.getItem('lang') || ''; } catch (error) { /* storage may be blocked */ }
      const preferredLanguage = document.documentElement.lang || stored || (navigator.language?.startsWith('ar') ? 'ar' : 'en');
      const lang = preferredLanguage === 'ar' ? 'ar' : 'en';
      const label = document.getElementById('lang-label');
      function applyLang(l) {
        document.documentElement.lang = l;
        document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.setAttribute('data-theme', document.documentElement.getAttribute('data-theme') || 'dark');
        if (label) label.textContent = l === 'en' ? 'AR' : 'EN';
        document.querySelectorAll('[data-i18n]').forEach((el) => {
          const k = el.getAttribute('data-i18n');
          if (dict[l][k]) el.textContent = dict[l][k];
        });
        document.title = (l === 'ar' ? 'صفحة غير موجودة · ' : '404 · Page Not Found · ') + 'Abdullah AL-Ghoul';
      }
      applyLang(lang);
      const btn = document.getElementById('lang-toggle');
      if (btn) {
        btn.addEventListener('click', () => {
          const next = document.documentElement.lang === 'ar' ? 'en' : 'ar';
          try { localStorage.setItem('lang', next); } catch (error) { /* current-page language still works */ }
          applyLang(next);
        });
      }
    })();
