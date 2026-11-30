const convertButton = document.querySelector('button')
const currencySelect = document.querySelector('.currency-select')

function convertValues() {
    const inputCurrencyValue = document.querySelector('.currency-convert').value
    const logoMoeda2 = document.getElementById('logo-moeda2')
    const currencyValueToConvert = document.querySelector('.currency-value-to-convert')
    const currencyValueConverted = document.querySelector('.currency-value')

    const dolarToday = 5.56
    const euroToday = 6.09
    const bitcoinToday = 333371.82
    const libraToday = 7.27

    if (currencySelect == 'dolar') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(inputCurrencyValue / dolarToday)
        logoMoeda2.src = './assets/img/estados-unidos (1) 1.png'
    }

    if (currencySelect == 'euro') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(inputCurrencyValue / euroToday)
        logoMoeda2.src = './assets/img/Design sem nome 3.png'
    }

    if(currencySelect == 'libra'){
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(inputCurrencyValue / libraToday)
        logoMoeda2.src = './assets/img/libra 1.png'
    }

    if(currencySelect == 'bitcoin'){
        currencyValueConverted.innerHTML = new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 8
        }).format(inputCurrencyValue / bitcoinToday)
        logoMoeda2.src = './assets/img/bitcoin 1.png'
    }

    currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(inputCurrencyValue)


    
}

function changeCurrynce(){
    const changeName = document.getElementById('change-name')

    if(currencySelect == 'dolar'){
        changeName.innerHTML = 'Dólar Americano'
    }

    if(currencySelect == 'euro'){
        changeName.innerHTML = 'Euro'
    }

    if(currencySelect == 'libra'){
        changeName.innerHTML = 'Libra'
    }

    if(currencySelect == 'bitcoin'){
        changeName.innerHTML = 'Bitcoin'
        logoMoeda2.src = './assets/img/bitcoin 1.png'
    }

    convertValues()
}

currencySelect.addEventListener('change', changeCurrynce)
convertButton.addEventListener('click', convertValues)
