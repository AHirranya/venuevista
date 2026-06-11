import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function ReportCharts({ reports }) {
  if (!reports) {
    return <p>Loading reports...</p>;
  }

  const bookingTypes = reports.booking_types || [];
  const bookingStatus = reports.booking_status || [];
  const popularVenues = reports.popular_venues || [];
  const revenueByVenue = reports.revenue_by_venue || [];

  const pieColors = ["#2563eb", "#16a34a", "#f59e0b", "#dc2626", "#7c3aed"];

  return (
    <div className="charts-section">
      <h2>Visual Reports</h2>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Bookings by Type</h3>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={bookingTypes}>
              <XAxis dataKey="booking_type" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Bookings by Status</h3>

          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={bookingStatus}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                outerRadius={85}
                label
              >
                {bookingStatus.map((entry, index) => (
                  <Cell
                    key={entry.status}
                    fill={pieColors[index % pieColors.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Popular Venues</h3>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={popularVenues}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total_bookings" fill="#16a34a" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Revenue by Venue</h3>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={revenueByVenue}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default ReportCharts;