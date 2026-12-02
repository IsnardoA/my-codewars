// 1 Remove First and Last Character
// Task
// Your goal is to write a function that removes the first and last characters of a string.You're given one parameter, the original string.
// Important: Your function should handle strings of any length ≥ 2 characters.For strings with exactly 2 characters, return an empty string.

// function removeChar(str) {
//     return str.substring(1, str.length - 1);
// }
// console.log(removeChar("apples"));

//2 Rules of the "Rock, Paper, Scissors" game are:
// Rock beats Scissors
// Scissors beat Paper,
// Paper beats Rock.
// Let's play! You have to return which player won! In case of a draw return Draw!.
// const rps = (p1, p2) => {
// 	if (p1 == p2) return 'Draw';
// 	let rules = {
// 		rock: 'scissors',
// 		paper: 'rock',
// 		scissors: 'paper',
// 	};
// 	if (p2 == rules[p1]) {
// 		return 'Player 1 Won!';
// 	} else {
// 		return 'Player 2 Won!';
// 	}
// };
// console.log(rps('rock', 'rock'));

//3 Task
// You get an array of numbers, return the sum of all of the positives ones.
// function positiveSum(arr) {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > 0) {
//             sum = sum + arr[i];
//         }
//     }
//     return sum;
// }
// console.log(positiveSum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))

// function positiveSum(arr) {
//   return arr.reduce((a, b) => a + (b > 0 ? b : 0), 0)
// }
// function positiveSum(arr) {
// 	return arr.reduce((a, b) => a + (b > 0 ? b : 0), 0)
// }
// console.log(positiveSum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))

//4 Your task is to create a function that does four basic mathematical operations.
// The function should take three arguments - operation(string / char), value1(number), value2(number).
// The function should return result of numbers after applying the chosen operation.

// function basicOp(operation, value1, value2) {
//     switch (operation) {
//         case "+":
//             return value1 + value2;
//         case "-":
//             return value1 - value2;
//         case "*":
//             return value1 * value2;
//         case "/":
//             return value1 / value2;
//         default:
//             return 0;
//     }
// }
// console.log(basicOp("*", 20, 10));

//5 Write a function that accepts a non-negative integer n and a string s as parameters, and returns a string of s repeated exactly n times.

// function repeatStr(n, s) {
//   let starterString = '';

//   for (let i = 0; i < n; i++) {
//     starterString += s
//   }
//   return starterString;
// }

// repeatStr = (n, s) => s.repeat(n)
// console.log(repeatStr(5, 'Hi '))

//6 Write a function to split a string and convert it into an array of words.
// function stringToArray(string) {
// 	return string.split(" ");
// }
// console.log(stringToArray("Happy Birthday To You"));

//7 Given an array of integers, return a new array with each value doubled.
// function maps(x) {
// 	return x.map((num) => num * 2);
// }
// console.log(maps([2, 4, 6]));

//8 A hero is on his way to the castle to complete his mission. However, he's been told that the castle is surrounded with a couple of powerful dragons! each dragon takes 2 bullets to be defeated, our hero has no idea how many bullets he should carry.. Assuming he's gonna grab a specific given number of bullets and move forward to fight another specific given number of dragons, will he survive?
// Return true if yes, false otherwise :)
// function hero(bullets, dragons) {
//     return bullets >= dragons * 2;
// }
// console.log(hero(6, 2));

//9
// I'm new to coding and now I want to get the sum of two arrays... Actually the sum of all their elements. I'll appreciate for your help.
// P.S. Each array includes only integer numbers. Output is a number too.

// function arrayPlusArray(arr1, arr2) {
// 	return arr1.concat(arr2).reduce((acc, cur) => acc + cur);
// }
// console.log(arrayPlusArray([2, 3, 4, 5], [9, 8, 7, 6]));
// function arrayPlusArray(arr1, arr2) {
// 	return arr1.concat(arr2).reduce((acc, cur) => acc + cur);
// }
// console.log(arrayPlusArray([9, 8, 7, 6], [20, 10, 30]));

//10
// Introduction
// The first century spans from the year 1 up to and including the year 100, the second century - from the year 101 up to and including the year 200, etc.
// Task
// Given a year, return the century it is in.
// function century(year) {
// 	return Math.ceil(year / 100);
// }
// console.log(century(1989));

// Kata Task
// I have a cat and a dog.
// I got them at the same time as kitten/puppy. That was humanYears years ago.
// Return their respective ages now as [humanYears,catYears,dogYears]

// const humanYearsCatYearsDogYears = (humanYears) => {
// 	let catYears = 0;
// 	let dogYears = 0;

// 	for (let i = 1; i <= humanYears; i++) {
// 		if (i === 1) {
// 			catYears += 15;
// 			dogYears += 15;
// 		} else if (i === 2) {
// 			catYears += 9;
// 			dogYears += 9;
// 		} else {
// 			catYears += 4;
// 			dogYears += 5;
// 		}
// 	}
// 	return `Human Years = ${humanYears}, Cat Years = ${catYears}, Dog Years = ${dogYears}`;
// };

// const humanYearsCatYearsDogYears = function (y) {
// 	if (y == 1) return [1, 15, 15];
// 	if (y == 2) return [2, 24, 24];
// 	return [y, (y - 2) * 4 + 24, (y - 2) * 5 + 24];
// };
// console.log(humanYearsCatYearsDogYears(12));

// Total amount of points
// Our football team has finished the championship.
// Our team's match results are recorded in a collection of strings. Each match is represented by a string in the format "x:y", where x is our team's score and y is our opponents score.

// const points = (games) =>
// 	games.reduce((output, current) => {
// 		return (output += current[0] > current[2] ? 3 : current[0] === current[2] ? 1 : 0);
// 	}, 0);
// function points(games) {
// 	return games.reduce((output, current) => {
// 		let x = parseInt(current[0]);
// 		let y = parseInt(current[2]);
// 		let value = x > y ? 3 : x === y ? 1 : 0;
// 		return output + value;
// 	}, 0);
// }

// function points(games) {
// 	let total = 0;
// 	games.map((game) => {
// 		if (game[0] === game[2]) {
// 			total += 1;
// 		} else if (game[0] > game[2]) {
// 			total += 3;
// 		}
// 	});
// 	return total;
// }
// console.log(points(["1:1", "2:2", "3:3", "4:4", "2:2", "3:3", "4:4", "3:3", "4:4", "4:4"]));

// Break camelCase
// Complete the solution so that the function will break up camel casing, using a space between words.
// Example
// "camelCasing"  =>  "camel Casing"
// "identifier"   =>  "identifier"
// ""             =>  ""
// function solution(string) {
// 	string = string.split("").map(function (element) {
// 		if (element === element.toUpperCase()) {
// 			element = " " + element;
// 		}
// 		return element;
// 	});
// 	return string.join("").trimStart();
// }

// function solution(string) {
// 	return string.replace(/([A-Z])/g, " $1").trimStart();
// }
// console.log(solution("HappyBirthdayToYou"));

// List Filtering
// Description:
// In this kata you will create a function that takes a list of non-negative integers and strings and returns a new list with the strings filtered out.
// Example
// filter_list([1,2,'a','b']) == [1,2]
// filter_list([1,'a','b',0,15]) == [1,0,15]
// filter_list([1,2,'aasf','1','123',123]) == [1,2,123]

// function filter_list(l) {
// 	let res = [];
// 	for (let item = 0; item < l.length; item++) {
// 		if (typeof l[item] === "number") {
// 			res.push(l[item]);
// 		}
// 	}
// 	return res;
// }
// console.log(filter_list([1, 2, "a", "b"]));

// function filter_list(l) {
// 	return l.filter(function (v) {
// 		return typeof v == "number";
// 	});
// }
// console.log(filter_list([1, 2, "a", "b"]));

// Array.dif
// Implement a function that computes the difference between two lists. The function should remove all occurrences of elements from the first list (a) that are present in the second list (b). The order of elements in the first list should be preserved in the result.
// Examples
// If a = [1, 2] and b = [1], the result should be [2].
// If a = [1, 2, 2, 2, 3] and b = [2], the result should be [1, 3].

// function arrayDiff(a, b) {
// 	return a.filter((x) => !b.includes(x));
// }

// function arrayDiff(a, b) {
// 	if (b.length == 0 || a.length == 0) return a;
// 	for (let i = 0; i < a.length; i++) {
// 		for (let j = 0; j < b.length; j++) {
// 			if (a[i] == b[j]) {
// 				a.splice(i, 1);
// 				i--;
// 			}
// 		}
// 	}
// 	return a;
// }
// console.log(arrayDiff([1, 2], [1]));

// Take a ten minute walk
// Description:
// You live in the city of Cartesia where all roads are laid out in a perfect grid. You arrived ten minutes too early to an appointment, so you decided to take the opportunity to go for a short walk. The city provides its citizens with a Walk Generating App on their phones -- everytime you press the button it sends you an array of one-letter strings representing directions to walk (eg. ['n', 's', 'w', 'e']). You always walk only a single block for each letter (direction) and you know it takes you one minute to traverse one city block, so create a function that will return true if the walk the app gives you will take you exactly ten minutes (you don't want to be early or late!) and will, of course, return you to your starting point. Return false otherwise.

// Note: you will always receive a valid array containing a random assortment of direction letters ('n', 's', 'e', or 'w' only). It will never give you an empty array (that's not a walk, that's standing still!).

// function isValidWalk(walk) {
// 	var dx = 0;
// 	var dy = 0;
// 	var dt = walk.length;

// 	for (var i = 0; i < walk.length; i++) {
// 		switch (walk[i]) {
// 			case "n":
// 				dy--;
// 				break;
// 			case "s":
// 				dy++;
// 				break;
// 			case "w":
// 				dx--;
// 				break;
// 			case "e":
// 				dx++;
// 				break;
// 		}
// 	}

// 	return dt === 10 && dx === 0 && dy === 0;
// }

// function isValidWalk(walk) {
// 	function count(val) {
// 		return walk.filter(function (a) {
// 			return a == val;
// 		}).length;
// 	}
// 	return walk.length == 10 && count("n") == count("s") && count("w") == count("e");
// }
// console.log(isValidWalk(["n", "s", "n", "s", "n", "s", "n", "s", "n", "s"]));

// Validate a PIN code
// ATM machines allow 4 or 6 digit PIN codes and PIN codes cannot contain anything but exactly 4 digits or exactly 6 digits.
// If the function is passed a valid PIN string, return true, else return false.
// "1234"   -->  true
// "12345"  -->  false
// "a234"   -->  false
// function validatePIN(pin) {
// 	return /^(\d{4}|d{6})$/.test(pin);
// }
// console.log(validatePIN("0987"));

// Count lowercase letters in a string
// Your task is simply to count the total number of lowercase letters in a string.
// "abcABC123" ===> 3

// function lowercaseCount(str) {
// 	return (str.match(/[a-z]/g) || []).length
// }
// console.log(lowercaseCount("abcABC123!@€£#$%^&*()_-+=}{[]|\':;?/>.<,~"))

// Alternate capitalization
// capitalize("abcdef") = ['AbCdEf', 'aBcDeF']. See test cases for more examples.
// The input will be a lowercase string with no spaces.

// function capitalize(s) {
// 	const odd = s
// 		.split('')
// 		.map((l, i) => (i % 2 !== 0 ? l.toUpperCase() : l))
// 		.join('')
// 	const even = s
// 		.split('')
// 		.map((l, i) => (i % 2 === 0 ? l.toUpperCase() : l))
// 		.join('')
// 	return [even, odd]
// }
// console.log(capitalize('codewarriors'))

// The Hashtag Generator
// function generateHashTag(str) {
// 	let hashtag = str.split(' ').reduce(function (tag, word) {
// 		return tag + word.charAt(0).toUpperCase() + word.substring(1)
// 	}, '#')
// 	return hashtag.length == 1 || hashtag.length > 140 ? false : hashtag
// }
// console.log(generateHashTag('codewars is good for you'))

// Lazy Repeater
// function makeLooper(str) {
// 	const i = 0,
// 		l = str.length
// 	return function () {
// 		return str[i++ % l]
// 	}
// }
// function makeLooper(str) {
// 	// TODO: return a function that loops through 'str' on successive invocations
// 	let i = 0,
// 		l = str.length
// 	return function () {
// 		return str[i++ % l]
// 	}
// }
// const loop = makeLooper('hello')
// console.log(loop())
// console.log(loop())
// console.log(loop())
// console.log(loop())
// console.log(loop())
// makeLooper = (s,i=0) => () => s[i++ % s.length]

// 7kyu - Given a string, you need to write a method that order every letter in this string in ascending order.
// Also, you should validate that the given string is not empty or null. If so, the method should return:
// "Invalid String!"
// const orderWord = (s) => (s ? [...s].sort().join('') : 'Invalid String!')

// function orderWord(s) {
// 	if (!s) {
// 		return 'Invalid String'
// 	}
// 	return s.split('').sort().join('')
// }
// console.log(orderWord('Isnardo'))

// 8kyu
// Push a hash/an object into array
// items = []
// items.push{ a: 'b', c: 'd' }
// items = []
// items.push({ a: 'b', c: 'd' })

// 7kyu
// Given a string of lowercase letters and an array of integer indices, capitalize all letters at the given indices. If an index is beyond the string, it should be ignored.
// Examples:
// "abcdef", [1,2,5]     ==> "aBCdeF"

function capitalize(s, arr) {
	let capS = s.split('')

	for (let i = 0; i < arr.length; i++) {
		if (capS[arr[i]]) {
			capS[arr[i]] = capS[arr[i]].toUpperCase()
		}
	}

	capS = capS.join('')
	return capS
}
console.log(capitalize('isnardoaburto', [0, 7]))
