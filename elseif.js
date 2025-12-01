const nilai =-1;

if (nilai >0 && nilai<10) {
    console.log("Nilai ini adalah Satuan")
} else if (nilai>= 10 && nilai<100) {
    console.log("Nilai ini adalah Puluhan")
} else if (nilai>=100 && nilai<1000) {
    console.log("Nilai ini adalah Ratusan")
} else {
    console.log("Nilai ini adalah "+nilai)
}