// script.js – made specifically for your my_weight (1).csv with month numbers 1–12

document.addEventListener("DOMContentLoaded", async () => {
  const canvas = document.getElementById("weightChart");
  
  try {
    // Load your exact CSV file name
    const response = await fetch("my_weight (1).csv");
    if (!response.ok) throw new Error("CSV not found – check filename spelling");

    const csvText = await response.text();
    const lines = csvText.trim().split(/\r?\n/);

    // Skip header row
    const data = lines.slice(1).map(line => {
      const [monthStr, weightStr] = line.split(",").map(s => s.trim());
      const month = parseInt(monthStr, 10);
      const weight = parseFloat(weightStr);
      
      // Create a real date: November 20, 2025 + month number → 2025-month-01
      const date = new Date(2025, month - 1, 1); // month is 0-indexed in JS
      
      return { date, weight };
    });

    // Sort just in case (your file is already sorted)
    data.sort((a, b) => a.date - b.date);

    // Create nice month labels like "Jan", "Feb", etc.
    const labels = data.map(d => d.date.toLocaleString('default', { month: 'short' }));
    const weights = data.map(d => d.weight);

    // Draw the chart
    new Chart(canvas.getContext("2d"), {
      type: "line",
      data: {
        labels: labels,
        datasets: [{
          label: "Weight (kg)",
          data: weights,
          borderColor: "#00ff9d",
          backgroundColor: "rgba(0, 255, 157, 0.15)",
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 10,
          pointBackgroundColor: "#00ff9d",
          pointBorderColor: "#fff",
          pointBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { labels: { color: "#eee", font: { size: 16 } } },
          tooltip: {
            callbacks: {
              title: (items) => {
                const monthIndex = items[0].dataIndex;
                const monthNames = ["January", "February", "March", "April", "May", "June",
                                  "July", "August", "September", "October", "November", "December"];
                return monthNames[monthIndex] + " 2025";
              }
            }
          }
        },
        scales: {
          x: {
            ticks: { color: "#ccc", font: { size: 14 } },
            grid: { color: "#333" },
            title: { display: true, text: "Month", color: "#eee", font: { size: 16 } }
          },
          y: {
            ticks: { color: "#ccc", font: { size: 14 } },
            grid: { color: "#333" },
            title: { display: true, text: "Weight (kg)", color: "#eee", font: { size: 16 } }
          }
        }
      }
    });

    console.log("Your 2025 weight chart is ready!");

  } catch (err) {
    console.error(err);
    alert("Error loading data: " + err.message);
  }
});