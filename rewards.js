// Wait for HTML to load
document.addEventListener("DOMContentLoaded", () => {
    console.log("Rewards page is ready!");
    // 1. Select HTML elements
    const stampCount = document.getElementById("stampCount");
    const stampGrid = document.getElementById("stampGrid");
    const progressMessage = document.getElementById("progressMessage");
    const progressFill = document.getElementById("progressFill");
    const rewardStatus = document.getElementById("rewardStatus");
    const redeemRewardBtn = document.getElementById("redeemRewardBtn");
    const rewardsHistory = document.getElementById("rewardsHistory");
    // 2. Get saved reward information
    let rewardsData = JSON.parse(
        localStorage.getItem("brewRewards")
    ) || {
        stamps: 0,
        processedOrders: [],
        history: []
    };
    // 3. Get completed orders
    const orders = JSON.parse(
        localStorage.getItem("brewOrders")
    ) || [];
    // 4. Award stamps only for completed orders
    function calculateRewards() {
        orders.forEach(order => {
            const status = (order.status || "").toLowerCase();
            // Ignore orders that are not completed
            if (status !== "completed") {
                return;
            }
            // Identify each order
            const orderID = String(
                order.orderNumber || order.id || ""
            );
            // Ignore orders without an ID
            if (!orderID) {
                return;
            }
            // Prevent duplicate stamps
            if (rewardsData.processedOrders.includes(orderID)) {
                return;
            }
            // Count all drinks in the order
            const drinkCount = (order.items || []).reduce(
                (total, item) => {
                    return total + Number(item.quantity || 0);
                },
                0
            );
            if (drinkCount <= 0) {
                return;
            }
            // Award one stamp per drink
            rewardsData.stamps += drinkCount;
            // Remember this order
            rewardsData.processedOrders.push(orderID);
            // Record the reward activity
            rewardsData.history.unshift({
                message: `${drinkCount} coffee stamp${drinkCount === 1 ? "" : "s"} earned`,
                date: new Date().toLocaleDateString("en-NG"),
                orderNumber: orderID
            });
        });
        saveRewards();
    }
    // 5. Save reward information
    function saveRewards() {
        localStorage.setItem(
            "brewRewards",
            JSON.stringify(rewardsData)
        );
    }
    // 6. Update the stamp display
    function updateStampDisplay() {
        const currentStamps = rewardsData.stamps % 10;
        const hasReward = rewardsData.stamps >= 10;
        const displayStamps = hasReward ? 10 : currentStamps;
        // Update stamp number
        stampCount.textContent = displayStamps;
        // Update stamp circles
        const stamps = stampGrid.querySelectorAll(".stamp");
        stamps.forEach((stamp, index) => {
            if (index < displayStamps) {
                stamp.classList.add("collected");
                stamp.textContent = "✓";
            } else {
                stamp.classList.remove("collected");
                stamp.textContent = index + 1;
            }
        });
        // Update progress bar
        const progress = (displayStamps / 10) * 100;
        progressFill.style.width = progress + "%";
        // Update progress message
        if (hasReward) {
            progressMessage.textContent =
                "Congratulations! You've unlocked a free coffee!";
        } else if (currentStamps === 0) {
            progressMessage.textContent =
                "Buy a coffee and start collecting stamps!";
        } else {
            const remaining = 10 - currentStamps;
            progressMessage.textContent =
                `You're ${remaining} stamp${remaining === 1 ? "" : "s"} away from a free coffee!`;
        }
        // Update free coffee section
        if (hasReward) {
            rewardStatus.textContent =
                "You've earned a free coffee! Choose any drink on our menu.";
            redeemRewardBtn.disabled = false;
        } else {
            rewardStatus.textContent =
                `${10 - currentStamps} more stamp${10 - currentStamps === 1 ? "" : "s"} until your free coffee.`;
            redeemRewardBtn.disabled = true;
        }
    }
    // 7. Display rewards history
    function displayRewardsHistory() {
        rewardsHistory.innerHTML = "";
        if (rewardsData.history.length === 0) {
            rewardsHistory.innerHTML = `
                <p class="no-rewards">
                    Your reward activity will appear here.
                </p>
            `;
            return;
        }
        rewardsData.history.forEach(activity => {
            const historyItem = document.createElement("div");
            historyItem.className = "reward-history-item";
            const message = document.createElement("p");
            message.textContent = activity.message;
            const date = document.createElement("span");
            date.textContent = activity.date;
            historyItem.appendChild(message);
            historyItem.appendChild(date);
            rewardsHistory.appendChild(historyItem);
        });
    }
    // 8. Redeem free coffee
    redeemRewardBtn.addEventListener("click", () => {
        if (rewardsData.stamps < 10) {
            return;
        }
        // Remove 10 stamps
        rewardsData.stamps -= 10;
        // Record redeemed reward
        rewardsData.history.unshift({
            message: "Free coffee reward redeemed",
            date: new Date().toLocaleDateString("en-NG")
        });
        // Save changes
        saveRewards();
        // Refresh the page display
        updateStampDisplay();
        displayRewardsHistory();
        alert("Congratulations! Your free coffee has been redeemed!");
    });
    // 9. Run everything when page opens
    calculateRewards();
    updateStampDisplay();
    displayRewardsHistory();
});