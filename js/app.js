const imgElements = document.querySelectorAll('.slide'),
    previousBtn = document.querySelector('.prev'),
    nextBtn = document.querySelector('.next');

    
let currentImgIndex = 0;


const nextImgHandler = () => {

    imgElements[currentImgIndex].classList.remove('active');

    currentImgIndex++;

    if(currentImgIndex >= imgElements.length) {
        currentImgIndex = 0;
    }

    imgElements[currentImgIndex].classList.add('active');
}

const previousImgHandler = () => {
    imgElements[currentImgIndex].classList.remove('active');

    currentImgIndex--;

    if(currentImgIndex < 0) {
        currentImgIndex = imgElements.length -1;
    }

    imgElements[currentImgIndex].classList.add('active');

}


nextBtn.addEventListener('click', nextImgHandler);
previousBtn.addEventListener('click', previousImgHandler);
