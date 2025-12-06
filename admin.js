// Black Ranger Identity Vault - Admin Dashboard
// JavaScript for dynamic interactions and future data integration

document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Admin Dashboard initialized")

  // Initialize sidebar navigation
  initializeSidebarNavigation()

  // Add hover effects to stat cards
  initializeStatCards()
})

/**
 * Initialize sidebar navigation click handlers
 */
function initializeSidebarNavigation() {
  const navItems = document.querySelectorAll(".nav-item")

  navItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault()

      // Remove active class from all nav items
      navItems.forEach((nav) => nav.classList.remove("active"))

      // Add active class to clicked item
      this.classList.add("active")

      // Get the section id from href
      const sectionId = this.getAttribute("href").substring(1)
      console.log("[v0] Navigation clicked: " + sectionId)

      // Future: Load section-specific data here
    })
  })
}

/**
 * Initialize stat card animations
 */
function initializeStatCards() {
  const statCards = document.querySelectorAll(".stat-card")

  statCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-4px)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })
}

/**
 * Future: Function to load dashboard data dynamically
 * This will be connected to a backend API
 */
function loadDashboardData() {
  console.log("[v0] Loading dashboard data...")
  // TODO: Connect to API endpoint for real data
}

/**
 * Future: Function to load verification logs
 */
function loadVerificationLogs() {
  console.log("[v0] Loading verification logs...")
  // TODO: Connect to API endpoint for logs data
}

/**
 * Future: Function to update stat values
 */
function updateStatValue(statType, value) {
  console.log("[v0] Updating " + statType + " to: " + value)
  // TODO: Update the specific stat card with new value
}
