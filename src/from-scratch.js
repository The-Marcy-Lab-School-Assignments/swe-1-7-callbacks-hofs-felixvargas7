// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((input, i) => {
    console.log(`Value: ${input}, index: ${i}.`);
  })

};

const makePeopleHappy = (peoples) => {
  peoples.forEach((people) => people.isHappy = true);
};

const getEvenNumbers = (arrNumbers) => {
  const isEven = (numb) => {
    return numb % 2 === 0;
  }
  const realEvens = arrNumbers.filter(isEven)
  return realEvens;
};

const doubleEveryNumber = (arrNumbers) => {
  return arrNumbers.map((number) => number * 2)
};

const convertToBooleans = (myArr) => {
  const newArr = myArr.map((number) => Boolean(number))
  return newArr
};

// Create your own Higher Order Functions:
const myForEach = (array, callback) => {
  // For each element add the index
  for (let i = 0; i < array.length; i++)
    callback(array[i]);
};

const myMap = (array, transform) => {
  let newArr = [];
  for (let i = 0; i < array.length; i++) {
    newArr.push(transform(array[i]))
  }
  return newArr;
};

const myFilter = (array, test) => {
  let newArr = [];
  for (let i = 0; i < array.length; i++) {
    if (test(array[i])) {
      newArr.push(array[i]);
    } else { }
  }
  return newArr;
};

const myFind = (array, test) => {
  for (let i = 0; i < array.length; i++) {
    if (test(array[i])) {
      return array[i];
    }
  }
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
