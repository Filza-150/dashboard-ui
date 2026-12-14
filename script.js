// Initialize charts after DOM load
document.addEventListener("DOMContentLoaded", function () {
  // Engagement Chart (Line Chart)
  const engagementCtx = document
    .getElementById("engagementChart")
    .getContext("2d");
  new Chart(engagementCtx, {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [
        {
          label: "Mentions",
          data: [3500, 4200, 3800, 4400, 4800, 5200, 5500],
          borderColor: "#4361ee",
          backgroundColor: "rgba(67, 97, 238, 0.2)",
          tension: 0.3,
          fill: true,
        },
        {
          label: "Engagement",
          data: [2800, 3100, 3400, 2900, 3600, 4200, 3900],
          borderColor: "#f72585",
          backgroundColor: "rgba(247, 37, 133, 0.2)",
          tension: 0.3,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            drawBorder: false,
          },
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
      plugins: {
        legend: {
          position: "top",
        },
      },
    },
  });

  // Sentiment Chart (Doughnut)
  const sentimentCtx = document
    .getElementById("sentimentChart")
    .getContext("2d");
  new Chart(sentimentCtx, {
    type: "doughnut",
    data: {
      labels: ["Positive", "Neutral", "Negative"],
      datasets: [
        {
          data: [72, 22, 6],
          backgroundColor: ["#10b981", "#f59e0b", "#ef4444"],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      cutout: "70%",
      plugins: {
        legend: {
          position: "bottom",
        },
      },
    },
  });

  // Platform Chart (Bar Chart)
  const platformCtx = document.getElementById("platformChart").getContext("2d");
  new Chart(platformCtx, {
    type: "bar",
    data: {
      labels: ["Facebook", "Twitter", "Instagram", "LinkedIn", "YouTube"],
      datasets: [
        {
          label: "Mentions",
          data: [32, 25, 18, 12, 13],
          backgroundColor: [
            "#4267B2",
            "#1DA1F2",
            "#E1306C",
            "#0077b5",
            "#FF0000",
          ],
          borderRadius: 8,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            drawBorder: false,
          },
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
      plugins: {
        legend: {
          display: false,
        },
      },
    },
  });
});
