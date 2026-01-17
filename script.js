function somme(nombre1,nombre2) {
    return nombre1+nombre2
}

console.log(somme(4,6))

function produit(nbre1,nbre2) {
    return nbre1*nbre2
    
}

console.log(produit(3,9));

var age = parseFloat(prompt("saisir votre age"))
if (age>=18) {
    console.log("majeur");
    

    
} else {
    console.log("mineur");
    
}



// 

var nombre = parseFloat (prompt("saisir votre nombre"))
if (nombre>0) {
    console.log ("positif")
} else if (nombre<0) {
    console.log ("negatif")
}else{}