import { format, isPast, isToday, isValid, parseISO, startOfDay } from "date-fns";

// Parse an ISO date into a valid or null
function parseDueDate(dueDateStr) {
    if (!dueDateStr) return null;
    const parsed = parseISO(String(dueDateStr));
    return isValid(parsed) ? parsed : null;
}

// Return a human readable date label
function formatDueDate(dueDateStr) {
    const date = parseDueDate(dueDateStr);
    if (!date) return "No due date";

    // Either today or the specified date
    if (isToday(date)) return "Today";
    return format(date, "MMM d, yyyy")
}

// Check if task is overdue
// (before start of today, and not already complete)
function isTaskOverdue(dueDateStr, isComplete = false) {
    if (isComplete) return false;
    const date = parseDueDate(dueDateStr);
    if (!date || isToday(date)) return false;

    return isPast(startOfDay(date));
}

export { formatDueDate, isTaskOverdue };
