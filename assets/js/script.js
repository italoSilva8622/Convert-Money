const convertButton = document.querySelector('.button-convert')
const currencySelect1 = document.querySelector('.currency-select1')
const currencySelect = document.querySelector('.currency-select2')

//Variaveis do modal
const modal = document.getElementById('meu-modal')
const btnAbrir = document.getElementById('abrir-modal')
const btnFechar = document.getElementById('fechar-modal')

function convertValues() {
    const inputCurrencyValue = document.querySelector('.currency-convert').value
    const logoMoeda2 = document.getElementById('logo-moeda2')
    const logoMoeda1 = document.getElementById('logo-moeda1')
    const currencyValueToConvert = document.querySelector('.currency-value-to-convert')
    const currencyValueConverted = document.querySelector('.currency-value')

    const realToday = 1
    const dolarToday = 5.56
    const euroToday = 6.09
    const bitcoinToday = 333371.82
    const libraToday = 7.27

    let valorReal = 0

    if (currencySelect.value === currencySelect1.value) {
        //Abrir um Modal de aviso
        modal.showModal()
        /* alert('ERRO 404! Moedas iguais, Escolha outra moeda!') */
        return
    }

  if (currencySelect1.value == '*') {
        valorReal = inputCurrencyValue * dolarToday
        currencyValueToConvert.innerHTML = '0,00'
        logoMoeda1.src = './assets/img/coin.png'
    }

    if (currencySelect1.value == 'dolar') {
        valorReal = inputCurrencyValue * dolarToday
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(inputCurrencyValue)
        logoMoeda1.src = './assets/img/estados-unidos (1) 1.png'
    }

    if (currencySelect1.value == 'euro') {
        valorReal = inputCurrencyValue * euroToday
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(inputCurrencyValue)
        logoMoeda1.src = './assets/img/Design sem nome 3.png'
    }

    if (currencySelect1.value == 'libra') {
        valorReal = inputCurrencyValue * libraToday
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(inputCurrencyValue)
        logoMoeda1.src = './assets/img/libra 1.png'
    }

    if (currencySelect1.value == 'bitcoin') {
        valorReal = inputCurrencyValue * bitcoinToday
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 8
        }).format(inputCurrencyValue)
        logoMoeda1.src = './assets/img/bitcoin 1.png'
    }

    if (currencySelect1.value == 'real') {
        valorReal = inputCurrencyValue * realToday
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(inputCurrencyValue)
        logoMoeda1.src = './assets/img/brasil 2.png'
    }

    if (currencySelect.value == '*') {
        currencyValueConverted.innerHTML = '0,00'
        logoMoeda2.src = './assets/img/coin.png'
    }
    
    if (currencySelect.value == 'dolar') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(valorReal / dolarToday)
        logoMoeda2.src = './assets/img/estados-unidos (1) 1.png'
    }

    if (currencySelect.value == 'euro') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(valorReal / euroToday)
        logoMoeda2.src = './assets/img/Design sem nome 3.png'
    }

    if (currencySelect.value == 'libra') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(valorReal / libraToday)
        logoMoeda2.src = './assets/img/libra 1.png'
    }

    if (currencySelect.value == 'bitcoin') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 8
        }).format(valorReal / bitcoinToday)
        logoMoeda2.src = './assets/img/bitcoin 1.png'
    }

    if (currencySelect.value == 'real') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valorReal / realToday)
        logoMoeda2.src = './assets/img/brasil 2.png'
    }

    
}

function changeCurrynce() {
    const changeName1 = document.getElementById('change-name1')
    const changeName = document.getElementById('change-name')

    if (currencySelect1.value == 'dolar') {
        changeName1.innerHTML = 'Dólar Americano'
    }

    if (currencySelect1.value == 'euro') {
        changeName1.innerHTML = 'Euro'
    }

    if (currencySelect1.value == 'libra') {
        changeName1.innerHTML = 'Libra'
    }

    if (currencySelect1.value == 'bitcoin') {
        changeName1.innerHTML = 'Bitcoin'
    }

    if (currencySelect1.value == 'real') {
        changeName1.innerHTML = 'Real'
    }
    
    if (currencySelect1.value == '*') {
        changeName1.innerHTML = 'Escolha uma moeda para converter'
    }

    if (currencySelect.value == 'dolar') {
        changeName.innerHTML = 'Dólar Americano'
    }

    if (currencySelect.value == 'euro') {
        changeName.innerHTML = 'Euro'
    }

    if (currencySelect.value == 'libra') {
        changeName.innerHTML = 'Libra'
    }

    if (currencySelect.value == 'bitcoin') {
        changeName.innerHTML = 'Bitcoin'
    }

    if (currencySelect.value == 'real') {
        changeName.innerHTML = 'Real'
    }

    if (currencySelect.value == '*') {
        changeName1.innerHTML = 'Escolha uma moeda para converter'
    }

    convertValues()
}

btnFechar.addEventListener('click', () => {modal.close()}) //Evento ao clicar no botão para fechar o modal
//Evento para o fechamento da modal fora da caixa na parte escura
modal.addEventListener('click', (evento) => {
  const dimensoes = modal.getBoundingClientRect();
  if (
    evento.clientX < dimensoes.left ||
    evento.clientX > dimensoes.right ||
    evento.clientY < dimensoes.top ||
    evento.clientY > dimensoes.bottom
  ) {
    modal.close();
  }
});

currencySelect1.addEventListener('change', changeCurrynce)
currencySelect.addEventListener('change', changeCurrynce)
convertButton.addEventListener('click', convertValues)