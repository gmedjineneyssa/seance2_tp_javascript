
function estpair(n){
    return n%2 ===0;

}
console.log(estpair(4));
console.log(estpair(5));

function maximum(a,b,c){
let max = a;
if(b>max) max = b;
if(c>max) max = c;
return max;
}
console.log("le plus grand est :" , maximum(12, 38, 23));

function convertir(gdes , taux){
    if(taux <=0){
    return "le taux doit etre superieur a 0";
    }
    return gdes/taux;
}

console.log(convertir(1000,0));s
