
// Task 1

const userDataA = Number(prompt('Сколько бананов вы хотите?', ''));
if (userDataA === 1) {
  alert(userDataA + ' banana');
  console.log(userDataA + ' banana');
} else if (!isNaN(userDataA) && userDataA > 1) {
  for (let i = 1; i <= userDataA; i++) {
    console.log(i + ' banana');
  }
}

// Task 2


const numberB = Number(prompt('Введите число', ''));
let sum = 0;
let i = 1;

if (!isNaN(numberB)) {
  do {
    if (i % 2 === 0) {
      sum += i;
    }
    i++;
  } while (i < numberB);

  console.log("Сумма чётных чисел:", sum);
}


// Task 3


const userDataC = Number(prompt('Введите число', ''));
const userPowC = Number(prompt('Введите степень', ''));

if (!isNaN(userDataC) && !isNaN(userPowC)) {
  const result = userDataC ** userPowC;
  console.log(result);
} else {
  alert('Есть разница между буквами и числами :)');
}

