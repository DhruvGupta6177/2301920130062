export const AUTH_TOKEN = "YOUR_VALID_TOKEN_FROM_STEP_B_HERE";

export async function fetchNotifications(page, type) {
    try {
        let url = `http://4.224.186.213/evaluation-service/notifications?page=${page}&limit=10`;

        // Append filter query parameters if it's not set to "All" or empty
        if (type && type !== "All") {
            url += `&notification_type=${type}`;
        }

        const res = await fetch(url, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + AUTH_TOKEN
            }
        });

        if (!res.ok) {
            throw new Error("HTTP error code status: " + res.status);
        }

        const data = await res.json();
        return data;
    } catch (err) {
        console.error("Fetch failed inside api wrapper:", err);
        return null;
    }
}

// Mandatory Logging Middleware Implementation
export async function Log(stack, level, pkg, message) {
    try {
        await fetch('http://4.224.186.213/evaluation-service/logs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + AUTH_TOKEN
            },
            body: JSON.stringify({
                stack: stack,
                level: level,
                package: pkg,
                message: message
            })
        });
    } catch (error) {
        // Fail quietly to protect application execution stability
    }
}