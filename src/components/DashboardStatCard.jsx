const DashboardStatCard = ({
  title,
  value,
  color,
  icon,
}) => {
  return (

    <div
      className="stat-card"
      style={{
        borderTop: `5px solid ${color}`,
      }}
    >

      <div className="stat-icon">
        {icon}
      </div>

      <h3>{value}</h3>

      <p>{title}</p>

    </div>

  );
};

export default DashboardStatCard;