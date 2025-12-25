export interface Point {
    x: number;
    y: number;
}

// Monotone Chain Convex Hull Algorithm
// Sorts points and builds upper and lower hulls
export function getConvexHull(points: Point[]): Point[] {
    if (points.length < 3) return points;

    // Sort by x then y
    points.sort((a, b) => a.x - b.x || a.y - b.y);

    // Build lower hull
    const lower: Point[] = [];
    for (let i = 0; i < points.length; i++) {
        while (
            lower.length >= 2 &&
            crossProduct(lower[lower.length - 2], lower[lower.length - 1], points[i]) <= 0
        ) {
            lower.pop();
        }
        lower.push(points[i]);
    }

    // Build upper hull
    const upper: Point[] = [];
    for (let i = points.length - 1; i >= 0; i--) {
        while (
            upper.length >= 2 &&
            crossProduct(upper[upper.length - 2], upper[upper.length - 1], points[i]) <= 0
        ) {
            upper.pop();
        }
        upper.push(points[i]);
    }

    // Concatenate (remove duplicate start/end points)
    upper.pop();
    lower.pop();
    return lower.concat(upper);
}

function crossProduct(o: Point, a: Point, b: Point): number {
    return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}
