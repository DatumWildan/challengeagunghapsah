function cekNumber(number){
    if (number == 0) {
        console.log("netral number")
    } else if (number > 0) {
        console.log("positive number")
    } else if (number < 0){
        console.log("negative number")
    }else{
        console.log("angkamu salah")
    }
}

cekNumber(2)

function penjumlahan(a,b) {
    let c= a+b
    console.log(a +" + "+b+" = "+c)
}
penjumlahan(2,90)


function perkalian(a,b){
    return a*b;
  
}

let kali = perkalian(2,5)
console.log(kali);


//ARROW FUNCTION
function sayBye(name) {
    console.log("Bye, " + name);
};

let sayBye2 = name => {    console.log("Bye, " + name);};

function add (x,y){
    return x+y;
};
let add2 = (x,y) => x+y;

let getIdentity = (namamu, age) => namamu +" adalah umur "+age;

let cetakHasil = getIdentity("John",24)
console.log(cetakHasil);