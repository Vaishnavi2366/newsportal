const newsData = [
  { title: "Global Climate Talks Resume", description: "World leaders discuss urgent climate action.", category: "Environment" },
  { title: "AI Revolution Accelerates", description: "Artificial intelligence reshapes global industries.", category: "Tech" },
  { title: "WHO Issues Health Advisory", description: "Updated global disease prevention guidelines released.", category: "Health" },
  { title: "International Space Mission Success", description: "Multinational satellite launch completed successfully.", category: "World" },
  { title: "Renewable Energy Breakthrough", description: "Scientists improve solar energy storage systems.", category: "Environment" },

  { title: "Global Markets Show Stability", description: "International markets respond to economic recovery signs.", category: "World" },
  { title: "New Cybersecurity Framework Announced", description: "Nations collaborate to combat cyber threats.", category: "Tech" },
  { title: "Oceans Conservation Agreement Signed", description: "Countries commit to protecting marine ecosystems.", category: "Environment" },
  { title: "Healthcare Innovation Summit Held", description: "Global experts discuss future medical technologies.", category: "Health" },
  { title: "Major Infrastructure Projects Launched", description: "Developing nations receive international funding.", category: "World" },

  { title: "Electric Vehicles Adoption Rises", description: "EV sales grow rapidly across continents.", category: "Tech" },
  { title: "Global Education Reforms Proposed", description: "New policies aim to improve learning outcomes.", category: "World" },
  { title: "Climate Monitoring Satellites Deployed", description: "Advanced satellites track climate change patterns.", category: "Environment" },
  { title: "Mental Health Awareness Campaigns Expand", description: "Governments increase focus on mental wellbeing.", category: "Health" },
  { title: "International Peace Talks Continue", description: "Diplomatic efforts aim to resolve global conflicts.", category: "World" }
];

const container = document.getElementById("news-container");
const buttons = document.querySelectorAll(".filter-bar button");

function renderNews(filter) {
  container.innerHTML = "";

  newsData
    .filter(item => filter === "all" || item.category === filter)
    .forEach(news => {
      const card = document.createElement("div");
      card.className = "news-card";
      card.innerHTML = `
        <h3>${news.title}</h3>
        <p>${news.description}</p>
        <small>${news.category}</small>
      `;
      container.appendChild(card);
    });
}

// Initial load (async simulation)
setTimeout(() => renderNews("all"), 800);

// Filter click
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    renderNews(btn.dataset.filter);
  });
});
