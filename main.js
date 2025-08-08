const arr = [`olma` , `banan` , `gilos` , `shaftoli` ]

console.log(arr)

const arrLength = (arr.length)

alert(`Boshlanishida arryning uzunligi ${arrLength}`)


if(confirm(`siz arryingizdan malumotlarni olib tashlamoqchimisiz`)){
    arr.pop();
    console.log(arr);
    alert(`hozirgi yangi uzunlik ${arr.length}`);
}else{
    alert(`arryning uzunligi ${arrLength}`)
    console.log(arr)
}







