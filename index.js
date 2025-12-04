
// // Assignment no "1"  " table for two "


// for (var i = 1; i <= 10; i++) {
//     console.log(" 2 " + " x " + i + " = " + (i * 2))
// }

// // reverse table 

for (var i = 10; i >= 1; i--) {
    console.log(" 2 " + " x " + i + " = " + (i * 2));
}



// // Assignment no "2"  " 2 dymantion array + sum of two array   "


var arr1 = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
var arr2 = [[10, 11, 12], [13, 14, 15], [16, 17, 18]];
// // console.log(arr1 + arr2);

// var sumOfArr =[]
// console.log(arr1[0][0] + arr2[0][0])
// console.log(arr1[0][1] + arr2[0][1])
// console.log(arr1[0][2] + arr2[0][2])
// console.log(arr1[1][0] + arr2[1][0])
// console.log(arr1[1][1] + arr2[1][1])
// console.log(arr1[1][2] + arr2[1][2])
// console.log(arr1[2][0] + arr2[2][0])
// console.log(arr1[2][1] + arr2[2][1])
// console.log(arr1[2][2] + arr2[2][2])

for (var i = 0; i < arr1.length; i++) {
        for (var j = 0; j < arr1[i].length; j++){
                console.log( arr1[i][j] + arr2[i][j])
        }
}
