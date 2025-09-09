document.addEventListener('DOMContentLoaded', () => {
    // Referencing
    action();
    movement();
    valid();
})

function  action(){
 const harmburger = document.querySelector('.harmburger')
 const listItem = document.querySelector('.list-item')
 const close = document.querySelector('.icon-close')
 const containerOne = document.querySelector('.big-container')
 const containerTwo = document.querySelector('.big-container2')
 const containerThree = document.querySelector('.big-container3')
 const simple = document.querySelector('.simple-mark')
 const easy = document.querySelector('.Easy-mark')
 const speed = document.querySelector('.speed-mark')

 console.log(listItem)
 console.log(containerOne)
  console.log(containerTwo)
   console.log(containerThree)
    console.log(simple)
     console.log(easy)
      console.log(speed)

 harmburger.addEventListener('click',()=>{
    listItem.classList.toggle('list-dark')
 })

 close.addEventListener('click',()=>{
    listItem.classList.remove('list-dark')

 })

 simple.addEventListener('click',()=>{
   containerOne.style.display ='flex'
   containerTwo.style.display = 'none'
   containerThree.style.display='none'
 })

  speed.addEventListener('click',()=>{
   containerOne.style.display ='none'
   containerTwo.style.display = 'flex'
   containerThree.style.display='none'
 })
 
 
  easy.addEventListener('click',()=>{
   containerOne.style.display ='none'
   containerTwo.style.display = 'none'
   containerThree.style.display='flex'
 })


}

function movement(){
  const arrowOne = document.querySelector('.arrow-one')
  const answer = document.querySelector('.Answer')
  const arrowDarkOne = document.querySelector('.arrow-darkone')

  const arrowTwo = document.querySelector('.arrow-two')
  const arrowDarkTwo = document.querySelector('.arrow-darktwo')
  const answerOne = document.querySelector('.Answer-one')


  const arrowThree = document.querySelector('.arrow-three')
  const arrowDarkThree = document.querySelector('.arrow-darkthree')
  const answerTwo = document.querySelector('.Answer-two')


    const arrowFour = document.querySelector('.arrow-four')
  const arrowDarkFour = document.querySelector('.arrow-darkfour')
  const answerThree = document.querySelector('.Answer-three')


 


  console.log(arrowOne)
  console.log(answer)

  arrowOne.addEventListener('click', ()=>{
   answer.style.display ='flex'
   arrowOne.style.display ='none'
   arrowDarkOne.style.display ='flex'
  })
   arrowDarkOne.addEventListener('click', ()=>{
   answer.style.display ='none'
   arrowOne.style.display ='block'
   arrowDarkOne.style.display ='none'
  })


    arrowTwo.addEventListener('click', ()=>{
   answerOne.style.display ='flex'
   arrowTwo.style.display ='none'
   arrowDarkTwo.style.display ='flex'
  })
     arrowDarkTwo.addEventListener('click', ()=>{
   answerOne.style.display ='none'
   arrowTwo.style.display ='block'
   arrowDarkTwo.style.display ='none'
  })

   arrowThree.addEventListener('click', ()=>{
   answerTwo.style.display ='flex'
   arrowThree.style.display ='none'
   arrowDarkThree.style.display ='flex'
  })
   arrowDarkThree.addEventListener('click', ()=>{
   answerTwo.style.display ='none'
   arrowThree.style.display ='block'
   arrowDarkThree.style.display ='none'
  })

   arrowFour.addEventListener('click', ()=>{
   answerThree.style.display ='flex'
   arrowFour.style.display ='none'
   arrowDarkFour.style.display ='flex'
  })
   arrowDarkFour.addEventListener('click', ()=>{
   answerThree.style.display ='none'
   arrowFour.style.display ='block'
   arrowDarkFour.style.display ='none'
  })
}

function valid(){
  const emailInput = document.getElementById('email')
  const errorMessage = document.getElementById('erro-message')
  const error = document.getElementById('error')

  console.log(error)
  console.log(errorMessage)
  console.log(emailInput)

  emailInput.addEventListener('input',validateEmail);

  function validateEmail(){
    const email =emailInput.value.trim();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(email)) {
      error.style.display = 'block';
      errorMessage.textContent = 'Invalid email address';
      errorMessage.style.display = 'flex'
    } else{
      error.style.display = 'none';
      errorMessage.textContent = '';
      errorMessage.style.display = 'none'
    }
  }
} 