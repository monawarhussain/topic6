function averageAndMedian(array) {
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    let average = sum / array.length;

    // Sort the array
    let sortedArray = array.sort();
    let median;
    if (sortedArray.length % 2 === 0) {
        median = (sortedArray[sortedArray.length / 2 - 1] + sortedArray[sortedArray.length / 2]) / 2;
    } else {
        median = sortedArray[(sortedArray.length - 1) / 2];
    }
    alert("Average: " + average + "\nMedian: " + median);
}

let array = [];
for (let i = 0; i < 5; i++) {
    let input = prompt("Enter a number:");
    array.push(parseInt(input));
}
averageAndMedian(array);