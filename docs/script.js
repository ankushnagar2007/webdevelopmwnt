const form = document.querySelector('.calculator');

form.addEventListener('submit', function(e) {

    e.preventDefault();
    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const result = document.querySelector('#result');

    if (isNaN(height) || height <= 0) {
        result.innerHTML = `Please give a valid height`;
    } 
    else if (isNaN(weight) || weight <= 0) {
        result.innerHTML = `Please give a valid weight`;
    } 
    else {
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);
result.innerHTML = `BMI : <span>${bmi}</span>`;
       
        
    if (bmi < 18.5) {
        result.innerHTML += `<p>Underweight</p>`;
    }
    else if (bmi < 25) {
        result.innerHTML += `<p>Normal weight</p>`;
    }
    else if (bmi < 30) {
        result.innerHTML += `<p>Overweight</p>`;
    }
    else {
        result.innerHTML += `<p>Obesity</p>`;
    }
    }
});