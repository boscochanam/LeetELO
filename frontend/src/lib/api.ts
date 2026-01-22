const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export async function fetchUserStats(username: string) {
    try {
        const response = await fetch(`${API_URL}/users/${username}/stats`);
        if (!response.ok) {
            console.error(`Error fetching stats for ${username}: ${response.statusText}`);
            return null;
        }
        return await response.json();
    } catch (error) {
        console.error("API Error (fetchUserStats):", error);
        return null;
    }
}

export async function syncActivity(username: string) {
    try {
        const response = await fetch(`${API_URL}/activity/sync?username=${username}`, {
            method: "POST",
        });
        if (!response.ok) {
            console.error(`Sync failed for ${username}: ${response.statusText}`);
            return null;
        }
        return await response.json();
    } catch (error) {
        console.error("Sync Error (syncActivity):", error);
        return null;
    }
}

export async function fetchActivityFeed(username: string) {
    try {
        const response = await fetch(`${API_URL}/activity/feed/${username}`);
        if (!response.ok) {
            console.error(`Error fetching feed for ${username}: ${response.statusText}`);
            return [];
        }
        return await response.json();
    } catch (error) {
        console.error("Feed Error (fetchActivityFeed):", error);
        return [];
    }
}

export async function fetchLeaderboard() {
    try {
        const response = await fetch(`${API_URL}/leaderboard`);
        if (!response.ok) {
            console.error("Error fetching leaderboard:", response.statusText);
            return [];
        }
        return await response.json();
    } catch (error) {
        console.error("Leaderboard Error (fetchLeaderboard):", error);
        return [];
    }
}
