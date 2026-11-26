/* apply the saved light/dark choice before anything paints */
try { var th = localStorage.getItem('spa-theme'); if (th) document.documentElement.dataset.mode = th; } catch (e) {}
