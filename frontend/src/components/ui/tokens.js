// One place for the app's look. Shared UI components read from here instead of
// repeating hex values and font stacks in every file.
export const COLORS = {
    ink: '#000',
    paper: '#fff',
    muted: '#666',
    subtle: '#f8f8f8',
    red: '#FF0000',
    yellow: '#FFD500',
    blue: '#0000FF',
    green: '#00AA00',
};

export const FONT = '"Inter", "Helvetica Neue", Calibri, sans-serif';
export const BORDER = `3px solid ${COLORS.ink}`;

// Button colour sets: background, text.
export const VARIANTS = {
    primary: { bg: COLORS.blue, fg: COLORS.paper },
    danger: { bg: COLORS.red, fg: COLORS.paper },
    accent: { bg: COLORS.yellow, fg: COLORS.ink },
    success: { bg: COLORS.green, fg: COLORS.paper },
    plain: { bg: COLORS.paper, fg: COLORS.ink },
};
