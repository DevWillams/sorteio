function generateNumber() {

    const Min = Math.ceil(document.querySelector('.input-main').value);
    const Max = Math.floor(document.querySelector('.input-max').value);

     if (Min >= Max) {
    alert("Valor inválido! O valor mínimo não pode ser maior que o máximo.");
    }
    else {
    const result = Math.floor(Math.random() * (Max - Min + 1)) + Min;

    alert(`O número sorteado foi: ${result}`);
}
}