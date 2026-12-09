import { format, isPast, isToday, isValid, parseISO, startOfDay } from "date-fns";

// Parse an ISO date into a valid or null
function parseDueDate(dueDateStr) {
    if (!dueDateStr) return null;
    const parsed = parseISO(String(dueDateStr));
    return isValid(parsed) ? parsed : null;
}
