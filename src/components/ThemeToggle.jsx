export default function ThemeToggle({ theme, setTheme }) {
  return (
    <button
      className={`theme-toggle ${theme}`}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <span className="thumb">🌙</span>
    </button>
  );
}
