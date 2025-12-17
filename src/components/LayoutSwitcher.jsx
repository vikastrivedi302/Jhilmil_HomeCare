function LayoutSwitcher({ layout, setLayout }) {
  return (
    <div className="layout-switcher">
      {["classic", "modern", "card"].map((item) => (
        <button
          key={item}
          className={layout === item ? "active" : ""}
          onClick={() => setLayout(item)}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default LayoutSwitcher;
