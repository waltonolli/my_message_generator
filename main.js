const messages = {
    morning: [
        "Good morning! Today will be amazing!",
        "Start your day with positive energy!",
        "Believe it: great things are coming!",
        "Wake up with determination and go to bed with satisfaction.",
        "Every morning is a fresh start.",
        "Make today count!",
        "Success begins with a positive mindset.",
        "You have the power to create your day.",
        "Small steps today lead to big results tomorrow.",
        "Be brave enough to start.",
        "Your future starts this morning.",
        "Focus on your goals and make it happen.",
        "Today is full of possibilities."
    ],

    afternoon: [
        "Keep going! You're doing great!",
        "Stay focused and finish strong!",
        "The afternoon is another chance to win!",
        "Don't stop now — you're halfway there.",
        "Progress is progress, no matter how small.",
        "Keep pushing forward.",
        "Your effort will pay off.",
        "Stay consistent and trust the process.",
        "Finish what you started.",
        "You are stronger than your excuses.",
        "Turn pressure into motivation.",
        "Make this afternoon productive.",
        "Success is built one step at a time."
    ],

    evening: [
        "Great job today!",
        "Rest and recharge your energy!",
        "You did your best today!",
        "Be proud of what you accomplished today.",
        "Relax — tomorrow is a new opportunity.",
        "Every effort counts.",
        "Reflect, learn, and grow.",
        "End your day with gratitude.",
        "You moved closer to your goals today.",
        "Rest is part of success.",
        "Prepare your mind for a better tomorrow.",
        "You deserve peace tonight.",
        "Celebrate your small wins."
    ]
}

function generateMessage() {
    const hour = new Date().getHours();
    let period;

    if (hour < 12) {
        period = "morning";
    } else if (hour < 18) {
        period = "afternoon";
    } else {
        period = "evening";
    }

    const periodMessages = messages[period];
    const index = Math.floor(Math.random() * periodMessages.length);
    document.getElementById("message").innerText = periodMessages[index];
}

generateMessage();