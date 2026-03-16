let array = [1, 2, 3, 4, 5];
for (let i = 0; i < array.length; i++) {
    let input = prompt("Enter a number:");
    array[i] = parseInt(input);
}
const max = Math.max(...array);
alert("The maximum number is: " + max);