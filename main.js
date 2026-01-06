let bn = +prompt('Введите любое число')

if (bn === 1){
    alert(bn + ' banana');
}else if (bn > 1){
    alert(bn + ' bananas')
}

let max = +prompt('Введите любое число')
let sum = 0

for (let i = 0; i <= max; i++) {
  if (i % 2 === 0) {
    sum += i;
  }
}

console.log("Сумма чётных чисел:" + sum);


let num = +prompt('Введите число')
let stepen = +prompt('Введите степень')
let final = 1

for(let i = 1; i <= stepen; i++){
    final *= num
}

alert('Получилось ' + final)