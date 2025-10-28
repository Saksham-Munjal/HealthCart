export const enableDarkMode = () => {
  document.documentElement.classList.add('dark');
  localStorage.setItem('theme', 'dark');
};

export const enableLigthMode = () => {
  document.documentElement.classList.remove('dark');
  localStorage.setItem('theme', 'light');
};

export const toggleTheme = () => {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
        enableLigthMode();
    } else {
        enableDarkMode();
    }   
};

export const loadTheme = () => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
        enableDarkMode();
    } else {
        enableLigthMode();
    }
};