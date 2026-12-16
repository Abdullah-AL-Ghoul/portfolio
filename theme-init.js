(function () {
      try {
        var queryLang = new URLSearchParams(location.search).get('lang');
        var storedLang = localStorage.getItem('lang');
        var lang = queryLang === 'ar' || queryLang === 'en' ? queryLang :
          (storedLang === 'ar' || storedLang === 'en' ? storedLang :
            (navigator.language && navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en'));
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      } catch (e) {}
      try {
        var savedTheme = localStorage.getItem('theme');
        var theme = savedTheme || 'dark';
        var colors = { dark: '#08090a', light: '#f4f5f9' };
        document.documentElement.setAttribute('data-theme', colors[theme] ? theme : 'dark');
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', colors[theme] || '#101318');
      } catch (e) {}
    })();
