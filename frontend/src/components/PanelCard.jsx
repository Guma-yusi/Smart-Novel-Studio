export default function PanelCard({ title, subtitle, children, actions }) {
  return (
    <section className="panel-card">
      <div className="panel-card__header">
        <div>
          <h3>{title}</h3>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        {actions ? <div className="panel-card__actions">{actions}</div> : null}
      </div>
      <div className="panel-card__body">{children}</div>
    </section>
  );
}
