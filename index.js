let homeCountEl = document.getElementById("home-score-el")
let homeCount = 0
let guestCountEl = document.getElementById("guest-score-el")
let guestCount = 0

let plusOneHomeBtn = document.getElementById("plus-one-home")
let plusTwoHomeBtn = document.getElementById("plus-two-home")
let plusThreeHomeBtn = document.getElementById("plus-three-home")

let plusOneGuestBtn = document.getElementById("plus-one-guest")
let plusTwoGuestBtn = document.getElementById("plus-two-guest")
let plusThreeGuestBtn = document.getElementById("plus-three-guest")

plusOneHomeBtn.addEventListener("click", function() 
{
    homeCount++
    homeCountEl.textContent = homeCount
})

plusTwoHomeBtn.addEventListener("click", function() 
{
    homeCount += 2
    homeCountEl.textContent = homeCount
})

plusThreeHomeBtn.addEventListener("click", function() 
{
    homeCount += 3
    homeCountEl.textContent = homeCount
})

plusOneGuestBtn.addEventListener("click", function() 
{
    guestCount++
    guestCountEl.textContent = guestCount
})

plusTwoGuestBtn.addEventListener("click", function() 
{
    guestCount += 2
    guestCountEl.textContent = guestCount
})

plusThreeGuestBtn.addEventListener("click", function() 
{
    guestCount += 3
    guestCountEl.textContent = guestCount
})