function TemplateMain({ sidebar, header, children, overlay }) {
  return (
    <div className="dashboard">
      {sidebar}

      <main className="dashboard-main">
        {header}
        {children}
      </main>

      {overlay}
    </div>
  );
}

export default TemplateMain;
