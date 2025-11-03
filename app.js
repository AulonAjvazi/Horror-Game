// Pre configured default settings
let goodButton = document.querySelector(".goodButton")
let notgoodButton = document.querySelector(".notGoodButton")
let h1Change = document.querySelector("h1")
let imagesSelect = document.querySelector(".photos")
let h5 = document.querySelector("h5")
let finalButtonPhase = document.querySelector(".confirmationButtonFinal")
let continueGame = 0
let actions = "default"
goodButton.addEventListener('click', startGoodDay, {once: true})
notgoodButton.addEventListener('click', startBadDay, {once: true})


//first phase of the game


// Start goodDay function
    function startGoodDay() {
    h1Change.classList.add("remove")
    goodButton.classList.add("remove")
    notgoodButton.classList.add("remove")
    continueGame++
    actions = "GoodDay"
    if(continueGame == 1 && actions == "GoodDay") {
    //  h1Change.classList.remove("remove")
    setTimeout(function () {
        h1Change.classList.remove("remove")
        goodButton.classList.remove("remove")
        notgoodButton.classList.remove("remove")
        continueGame++
        changeGameBehaviour()
    }, 1000)
    }
}


// Start notgoodDay function
    function startBadDay() {
    h1Change.classList.add("remove")
    goodButton.classList.add("remove")
    notgoodButton.classList.add("remove")
    continueGame++
    actions = "BadDay"
    if(continueGame == 1 && actions == "BadDay") {
    //  h1Change.classList.remove("remove")
    setTimeout(function () {
        h1Change.classList.remove("remove")
        goodButton.classList.remove("remove")
        notgoodButton.classList.remove("remove")
        continueGame++
        changeGameBehaviour()
    }, 1000)
    }
}


// changing game Behaviour based on if and else statements and conditions
function changeGameBehaviour() {
    goodButton.replaceWith(goodButton.cloneNode(true))
    notgoodButton.replaceWith(notgoodButton.cloneNode(true))
    goodButton = document.querySelector(".goodButton")
    notgoodButton = document.querySelector(".notGoodButton")
    if (actions == "GoodDay" && continueGame == 2) {
        h1Change.innerHTML = "Why are you so happy?"
        goodButton.innerHTML = "I'm pretty excited for today!"
        notgoodButton.innerHTML = "I had my morning coffee!"
        goodButton.addEventListener('click', function() {
            actions = "Excited mode start the images"
            secondPhaseCheckForGoodBtn()
        }, {once: true})

        notgoodButton.addEventListener('click', function() {
            actions = "Excited mode start the images"
            secondPhaseCheckForGoodBtn()
        }, {once: true})
    } else if(actions == "BadDay" && continueGame == 2) {
       secondPhaseCheckForGoodBtn()
    }
    }


    // Second phase of the game

    function secondPhaseCheckForGoodBtn() {
        switch (actions) {
            case "Excited mode start the images":
                h1Change.innerHTML = "Look at these images and stare at them"
                goodButton.classList.add("remove")
                notgoodButton.classList.add("remove")
                imagesSelect.classList.remove("remove")
                setTimeout(() => {
                    h5.classList.remove("remove")
                    finalButtonPhase.classList.remove("remove") 
                    finalButtonPhase.addEventListener('click', () => {
                    finalButtonPhase = new Audio(`mp3/jumpscare.mp3`)
                    let audioPlay = new Audio(`mp3/jumpscare.mp3`)
                    audioPlay.play()
                    setTimeout(() => {
                        endGame()
                    }, 2000);
                    })
                }, 7000);
                break;
            
                case "BadDay":
                h1Change.innerHTML = "Look at these images and stare at them"
                goodButton.classList.add("remove")
                notgoodButton.classList.add("remove")
                imagesSelect.classList.remove("remove")
                setTimeout(() => {
                    h5.classList.remove("remove")
                    finalButtonPhase.classList.remove("remove")
                    finalButtonPhase.addEventListener('click', () => {
                    finalButtonPhase = new Audio(`mp3/jumpscare.mp3`) // Overrides the DOM button to prevent repeated calls to secondPhaseCheckForGoodBtn().
                    let audioPlay = new Audio(`mp3/jumpscare.mp3`)
                    audioPlay.play()
                    setTimeout(() => {
                        endGame()
                    }, 2000);
                    })
                }, 7000);
                break;
            default:
                break;
        }
    }

    // End game
    function endGame() {
        h5.classList.add("remove")
        let finalButtonPhase = document.querySelector(".confirmationButtonFinal")
        finalButtonPhase.classList.add("remove")
        finalButtonPhase.replaceWith(finalButtonPhase.cloneNode(true))
        imagesSelect.classList.add("remove")
        h1Change.innerHTML = "Hopefully you liked this little project of mine and were you scared?..."
    }