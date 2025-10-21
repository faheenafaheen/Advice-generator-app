const iconDice = document.querySelector('.icon-dice')
const adviceId = document.querySelector('.Advice-container .advice-idNo')
const adviceText = document.querySelector('.advice-text p')
// fetchApi.then(msg => msg.json()).then(msg => console.log(msg))
console.log(adviceText);

iconDice.addEventListener('click', async () => {
    const fetchApi = await fetch("https://api.adviceslip.com/advice");
    const advices = await fetchApi.json()
    const idNo = advices.slip.id;
    const randomAdvice = advices.slip.advice;
    adviceId.innerHTML = idNo;
    adviceText.textContent =`"${randomAdvice}"`;

})
