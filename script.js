
let password = document.getElementById('password');
let lengthInput = document.getElementById('length');
let generateBtn = document.getElementById('generate-btn');
let copyBtn = document.getElementById('copy-btn');


let characters = [
    'a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z',
    'A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
    '0','1','2','3','4','5','6','7','8','9',
    '!','@','#','$','%','^','&','*','(',')','_','+','{','}','[',']','<','>','?','~','`','|','\\','/',';',':',',','.','-'
];

function getRandomPassword() {
    let randomPassword = "";
    let length = Number(lengthInput.value); 

    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        randomPassword += characters[randomIndex];
    }

    password.value = randomPassword;
}


function copyPassword() {
    
    document.execCommand("copy");
    alert("Password copied to clipboard!");
}


generateBtn.addEventListener('click', getRandomPassword);
copyBtn.addEventListener('click', copyPassword);
