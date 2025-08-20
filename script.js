const coin = document.querySelector('.coin-img')
const button = document.querySelector('.random')
const result = document.querySelector('.result')

result.textContent = 'Heads'

function coinFlip() {
    coin.src = 'resources/heads.svg'
    coin.classList.add('flip')

    setTimeout(() => {
        coin.classList.remove('flip')

        const randomNum = Math.floor(Math.random() * 2)

        if (randomNum === 0) {
            coin.src = 'resources/heads.svg'
            result.textContent = 'Heads'
        }
        else if (randomNum === 1) {
            coin.src = 'resources/tails.svg'
            result.textContent = 'Tails'
        }
    }, 2000)
}

button.addEventListener('click', () => {
    coinFlip()
})

coin.addEventListener('click', () => {
    coinFlip()
})