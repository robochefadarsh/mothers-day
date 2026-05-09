const steps = [
    { text: "I want to tell you something bangara....", img: null },
    { text: "We can never repay you for what ive done and even though i always like to talk i am not finding the right words to express my thanks but ill try to so dont judge", img: null },
    { 
        text: "Thank you for giving birth to us... thank you for raising me... thank you for disciplining me... thank you for teaching me skills to survive in this world... thank you for giving me those values for which i'm praised in the outside world... thank you for always standing up for us and lastly thank you for all those delicious foods that you made for me", 
        img: "assets/images/mom5.jpeg",
        isLong: true // This triggers the smaller font
    },
    { 
        text: "Uppu Chamki both of you thank you for always supporting me and spoiling me a bit for all those life lessons and love you've given me i can never repay you two but still", 
        img: "assets/images/mom4.jpeg" 
    },
    { text: "I've tried to show my appreciation through this so from me and all my brothers....", img: null }
];

let currentStep = 0;
const textElement = document.getElementById('message-text');
const sideImgCont = document.getElementById('side-image-container');
const sideImg = document.getElementById('side-image');
const gallery = document.getElementById('gallery');
const textWrapper = document.getElementById('text-wrapper');

document.body.addEventListener('click', () => {
    if (currentStep < steps.length) {
        const data = steps[currentStep];
        
        textElement.innerHTML = data.text;
        
        // Adjust font size for the long thank you slide
        if (data.isLong) {
            textElement.classList.add('small-font');
        } else {
            textElement.classList.remove('small-font');
        }

        if (data.img) {
            sideImg.src = data.img;
            sideImgCont.classList.remove('hidden');
        } else {
            sideImgCont.classList.add('hidden');
        }
        
        currentStep++;
    } else {
        textWrapper.classList.add('hidden');
        gallery.classList.remove('hidden');
        document.body.classList.add('final-slide');
    }
});