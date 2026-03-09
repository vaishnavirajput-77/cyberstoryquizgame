export const playSound = (type) => {
    // Only play in browser environments to avoid SSR errors if extrapolated later
    if (typeof Audio === "undefined") return;

    let src = "";
    switch (type) {
        case "click":
            // Short futuristic beep
            src = "https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg";
            break;
        case "success":
            // Access granted sound
            src = "https://actions.google.com/sounds/v1/science_fiction/access_granted.ogg";
            break;
        case "error":
            // Access denied buzzer
            src = "https://actions.google.com/sounds/v1/alarms/spaceship_alarm.ogg";
            break;
        case "type":
            // Typing terminal sound
            src = "https://actions.google.com/sounds/v1/office/typing_fast.ogg";
            break;
        case "boss":
            // Heavy cyber boss sound
            src = "https://actions.google.com/sounds/v1/horror/monster_hiss_and_growl.ogg";
            break;
    }

    if (src) {
        try {
            const audio = new Audio(src);
            audio.volume = type === 'type' ? 0.2 : 0.5; // lower volume for typing
            audio.play().catch(e => console.log("Audio playback prevented by browser auto-play policy until interaction."));
        } catch (e) {
            console.error("Audio error", e);
        }
    }
};
