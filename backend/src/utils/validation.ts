export function isValidTaskTitle(title: unknown): boolean {
    return (
        typeof title === 'string' &&
        title.trim().length > 0 &&
        title.trim().length <= 200
    );
}