const TIME_PATTERN = /^(\d{1,2}):(\d{2})(?:\s*([ap]m))?$/i;

/**
 * Parse a 12h or 24h slot label (handling Unicode whitespace) into total minutes from midnight.
 */
export const parseSlotMinutes = (rawTime) => {
    if (typeof rawTime !== 'string') return null;
    const cleaned = rawTime.replace(/\s+/g, ' ').trim();
    const match = cleaned.match(TIME_PATTERN);
    if (!match) return null;

    let hours = Number(match[1]);
    const minutes = Number(match[2]);
    const period = match[3]?.toLowerCase();

    if (minutes < 0 || minutes > 59) return null;

    if (period) {
        if (hours < 1 || hours > 12) return null;
        if (period === 'pm' && hours !== 12) hours += 12;
        if (period === 'am' && hours === 12) hours = 0;
    } else if (hours < 0 || hours > 23) {
        return null;
    }

    return hours * 60 + minutes;
};

/**
 * Return the canonical `hh:mm AM/PM` label plus legacy/locale variants for matching stored slots.
 */
export const getSlotTimeVariants = (rawTime) => {
    const totalMinutes = parseSlotMinutes(rawTime);
    if (totalMinutes === null) {
        const trimmed = String(rawTime || '').trim();
        return trimmed ? [trimmed] : [];
    }

    const hours24 = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    const period = hours24 >= 12 ? 'PM' : 'AM';
    const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;

    const hh12 = String(hours12).padStart(2, '0');
    const hh24 = String(hours24).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const canonical = `${hh12}:${mm} ${period}`;

    return [...new Set([
        canonical,
        `${hours12}:${mm} ${period}`,
        `${hh12}:${mm} ${period.toLowerCase()}`,
        `${hours12}:${mm} ${period.toLowerCase()}`,
        `${hh12}:${mm}\u202f${period}`,
        `${hours12}:${mm}\u202f${period}`,
        `${hh24}:${mm}`,
        `${hours24}:${mm}`,
    ])];
};

/**
 * Remove any matching time-format variant of `slotTime` from a doctor's `slots_booked` map.
 */
export const releaseBookedSlot = async (doctorModel, docId, slotDate, slotTime) => {
    const variants = getSlotTimeVariants(slotTime);
    if (!docId || !slotDate || variants.length === 0) return;

    await doctorModel.findByIdAndUpdate(docId, {
        $pull: { [`slots_booked.${slotDate}`]: { $in: variants } }
    });
};
