var N = parseInt(prompt("Enter N:"));
var seed = parseInt(prompt("Enter seed:"));

var current = N;

for (var i = 0; i < 3; i++) {
    if (current % 2 == 0) {
        current = current / 2 + seed;
    } else {
        current = current * 3 - seed;
    }
}

var result = current;

if (result >= 100 && result <= 999) {
    var middle = Math.floor(result / 10) % 10;

    if (middle == seed) {
        alert("YES, " + result);
    } else {
        alert("NO, " + result);
    }
} else {
    alert("NO, " + result);
}