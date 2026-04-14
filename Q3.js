var N = parseInt(prompt("Enter N:"));
var K = parseInt(prompt("Enter K:"));

function isPalindrome(num) {
    var original = num;
    var rev = 0;

    while (num > 0) {
        var d = num % 10;
        rev = rev * 10 + d;
        num = Math.floor(num / 10);
    }

    return original == rev;
}

var answer = -1;

for (var X = 0; X <= 100000; X++) {
    var val = N + X;

    if (val % K == 0 && isPalindrome(val)) {
        answer = X;
        break;
    }
}

alert(answer);