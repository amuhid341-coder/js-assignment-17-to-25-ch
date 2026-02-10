// 1. Declare and initialize an empty multidimensional array.
// (Array of arrays)
// let multiarray;
// multiarray = [[1,2],[1,3],[1,2]]
// for(let i = 0;i < multiarray.length; i++){
    // for(let j = 0;j < multiarray[1].length;j++){
        // console.log(multiarray[i][j])
    // }
// }

// 2. Declare and initialize a multidimensional array
// representing the following matrix:
// let multiarray2= [[0,1,2,3],[1,0,1,2],[2,1,0,1]]
// for(i = 0;i < multiarray2.length;i++){
    // console.log(multiarray2[i]);
// }

// 3. Write a program to print numeric counting from 1 to 10.
// for(let a = 1;a < 11;a++){
    // console.log(a);
// }

// 4. Write a program to print multiplication table of any
// number using for loop. Table number & length should be
// taken as an input from user
// let table = parseInt(prompt(`Enter the number to show the multiplication table`))
// for(let e = 1;e <= 10;e++){
    // console.log(table + " x " + e + " = " + table * e)
// }

// 5. Write a program to print items of the following array
// using for loop:
// 5. Write a program to print items of the following array
// using for loop:
// fruits = [“apple”, “banana”, “mango”, “orange”,
// “strawberry”]

// let fruits = [`apple`,`banana`,`mango`,`orange`,`strawberry`]
// for(let i = 0;i <= 4;i++){
    // console.log(`Element at index ${i} is ${fruits[i]}`)
// }

// 6. Generate the following series in your browser. See
// example output.
// a. Counting: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15
// b. Reverse counting: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1
// c. Even: 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20
// d. Odd: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19
// e. Series: 2k, 4k, 6k, 8k, 10k, 12k, 14k, 16k, 18k, 20k
// console.log(`counting will started`);

// for(let b = 1;b <= 15;b++){
//     console.log(`counting = ${b}`);
    
// }
// console.log(`counting is ended`);

// console.log(`now the reverse counting will start`);


// for(let c = 15;c >= 1;c--){
//     console.log(`reverse counting = ${c}`);
    
// }
// console.log(`now the reverse counting will be ended`);
// console.log(`now the even counting will start`);

// for(d = 0;d <= 20;d = d + 2){
//     console.log(`even counting = ${d}`);
// }
// console.log(`now the even counting will ended`);

// console.log(`now the odd counting will start`);

// for(e = 1;e <= 21;e = e + 2){
//     console.log(`odd  counting = ${e}`);
// }
// console.log(`now the odd counting will ended`);

// console.log(`now the series counting will start`);

// for(f = 0;f <= 20;f = f + 2){
//     console.log(`series counting = ${f}k`);
// }
// console.log(`now the series counting will ended`);

// 7. You have an array
// A = [“cake”, “apple pie”, “cookie”, “chips”, “patties”]
// Write a program to enable “search by user input” in an
// array.
// After searching, prompt the user whether the given item is
// found in the list or not. Example:

// let items = [`cake`,`apple pie`,`cookie`,`chips`,`patties`]
// let userinput = prompt("Enter the item you want to search:").toLowerCase();
// if(items.includes(userinput)){
//         alert(userinput + " is available in our bakery");
//     }else{
//         alert(userinput + " is not available in our bakery.");
//     }

// 8. Write a program to identify the largest number in the
// given array.
// A = [24, 53, 78, 91, 12].

//  let number = [24, 53, 78, 91, 12];
//  let largest =  Math.max(...number);
//  console.log(`the largest number is ${largest}`);

// 9. Write a program to identify the smallest number in the
// given array.
// A = [24, 53, 78, 91, 12]

// let numbers = [24, 53, 78, 91, 12];
// let smallest = Math.min(...numbers)
// console.log(`the smallest number is ${smallest}`);

// 10. Write a program to print multiples of 5 ranging 1 to
// 100.


// for(let t = 5;t <= 100;t = t + 5){
//     console.log(t);

// }
  

// 1. Write a program that takes two user inputs for first and
// last name using prompt and merge them in a new variable
// titled fullName. Greet the user using his full name.

// let firstName = prompt(`write your first name`)
// let lastName = prompt(`write you last name`)
// firstName.trim
// lastName.trim
// console.log(`${firstName} ${lastName}`);

// 2. Write a program to take a user input about his favorite
// mobile phone model. Find and display the length of user
// input in your browser
// let phone = prompt(`write your favorite Phone`)
// let favoritePhone = `My favorite phone is :` + phone
// console.log(`${favoritePhone}`+ ` length of the string : `+ favoritePhone.length);

// 3. Write a program to find the index of letter “n” in the word
// “Pakistani” and display the result in your browser .

// let pakistani = `pakistani`
// console.log(`index of `+ pakistani[7] + ` is `+  7 )

// 4. Write a program to find the last index of letter “l” in the
// word “Hello World” and display the result in your browser.

// let string1 = `hello world`
// let lastindex = string1.lastindexof("l")
// console.log(lastindex)

// 5. Write a program to find the character at 3rd index in the
// word “Pakistani” and display the result in your browser.

// let char = `pakistani`;
// let char1 = char.charAt(3)
// console.log(char1);

// 6. Repeat Q1 using string concat() method.

// let firstName = prompt(`write your first name`)
// let lastName = prompt(`write you last name`)
// let fullName = firstName.concat(" ",lastName)
// console.log(fullName);

// 7. Write a program to replace the “Hyder” to “Islam” in the
// word “Hyderabad” and display the result in your browser.

// let hydra = "Hydreabad"
// let rep = hydra.replace( "Hydreabad","Islam")
// console.log(rep);

// 8. Write a program to replace all occurrences of “and” in the
// string with “&” and display the result in your browser.
// var message = “Ali and Sami are best friends. They play cricket and
// football together.”;

// let msg = `Ali and Sami are best friends. They play cricket and
// football together.`
// let repl = msg.replaceAll("and","&")
// console.log(repl);

// 9. Write a program that converts a string “472” to a number
// 472. Display the values & types in your browser.

// let str = `472`
// let num = Number(str)
// console.log(typeof str)
// console.log(str)
// console.log(typeof num)
// console.log(num)

// 10. Write a program that takes user input. Convert and
// show the input in capital letters.


// let userin = prompt(`enter the input`)
// let uppercs = userin.toUpperCase
// console.log(userin)
// console.log(uppercs)

// 11. Write a program that takes user input. Convert and
// show the input in title case.


// let input = prompt("Enter text:");
// let words = input.toLowerCase().split(" ");
// let titleArry = [];
// for(let i = 0;i < words.length; i++){
//     titleArry.push(
//         words[i].charAt(0).toUpperCase() + words[i].slice(1)
//     )
// }
// let result = titleArry.join(" ")
// console.log(result);
// Write a program that converts the variable num to
// string.
// var num = 35.36 ;
// Remove the dot to display “3536” display in your browser.

// let num = 35.36 ;
// let str = num.toString();
// let repl = str.replace(`.`,``)
// console.log(repl)

// 13. Write a program to take user input and store username
// in a variable. If the username contains any special symbol
// among [@ . , !], prompt the user to enter a valid username.
// For character codes of [@ .
// Note:
// ASCII code of ! is 33
// ASCII code of , is 44
// ASCII code of . is 46
// ASCII code of @ is 64

let useri = prompt(`Enter your Username`)
if(33 || 44 || 46 || 64){
    alert(`You entered wrong USername`)
}else{
    alert(`Your username is correct`)
}


// 14. You have an array
// A = [cake”, “apple pie”, “cookie”, “chips”, “patties”]
// Write a program to enable “search by user input” in an
// array. After searching, prompt the user whether the given
// item is found in the list or not.
// Note: Perform case insensitive search. Whether the user
// enters cookie, Cookie, COOKIE or coOkIE, program
// should inform about its availability. Example:

// let items = [`cake`,`apple pie`,`cookie`,`chips`,`patties`]
// let userinput = prompt("Enter the item you want to search:").toLowerCase();
// if(items.includes(userinput)){
//         alert(userinput + " is available in our bakery");
//     }else{
//         alert(userinput + " is not available in our bakery.");
//     }


// 15. Write a program to take password as an input from
// user. The password must qualify these requirements:
// a. It should contain alphabets and numbers
// b. It should not start with a number
// c. It must at least 6 characters long
// If the password does not meet above requirements,
// prompt the user to enter a valid password.
// For character codes of a-z, A-Z & 0-9, refer to ASCII
// table at the end of this document.

let username = prompt(`Enter oyu password`)
let hasLetter = false;
let hasNumber = false;
for(let i = 0;i < username.length; i++){

    let code = username.charCodeAt(i)

    if((code >= 65 && code <=90 ||code >= 97 && code <= 122)){
        hasLetter = true
    }else if ( code >= 48 && code <= 57){
        hasNumber = true
    }

}


