const fs = require("fs");

try {
    // Step 1: Read and parse JSON
    const rawData = fs.readFileSync("data.json", "utf8");
    const data = JSON.parse(rawData);

    const n = data.keys.n;

    // Step 2: Build points array by converting each value from its base to decimal
    // Step 2: Build points array dynamically
let points = [];
Object.keys(data)
    .filter(key => !isNaN(key)) // only numeric keys
    .sort((a, b) => parseInt(a) - parseInt(b)) // sort by number
    .forEach((key, index) => {
        const base = parseInt(data[key].base, 10);
        const valueStr = data[key].value;
        const decimalValue = parseInt(valueStr, base);
        points.push({ x: parseInt(key), y: decimalValue });
    });


    

    // Step 3: Use first 3 points to solve for a, b, c
    let [p1, p2, p3] = points;

    let A = [
        [p1.x ** 2, p1.x, 1],
        [p2.x ** 2, p2.x, 1],
        [p3.x ** 2, p3.x, 1]
    ];

    let B = [p1.y, p2.y, p3.y];

    function determinant(m) {
        return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
             - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
             + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    }

    let detA = determinant(A);

    let A1 = JSON.parse(JSON.stringify(A));
    A1[0][0] = B[0]; A1[1][0] = B[1]; A1[2][0] = B[2];

    let A2 = JSON.parse(JSON.stringify(A));
    A2[0][1] = B[0]; A2[1][1] = B[1]; A2[2][1] = B[2];

    let A3 = JSON.parse(JSON.stringify(A));
    A3[0][2] = B[0]; A3[1][2] = B[1]; A3[2][2] = B[2];

    let a = determinant(A1) / detA;
    let b = determinant(A2) / detA;
    let c = determinant(A3) / detA;

    console.log("");
    console.log(`value of c: ${c}`); // extra line
    console.log("");
    console.log("Calculated decimal points:");
    console.table(points);
    console.log("");
    console.log(`Quadratic equation: y = ${a}x² + ${b}x + ${c}`);

} catch (err) {
    console.error("❌ Error:", err.message);
}
