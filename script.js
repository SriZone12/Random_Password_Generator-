const Password = document.getElementById("Password");

let passwordLength = 10;
let UpperCase = true;
let LowerCase = true;
let Symbols = true;
let Numbers = true;

const GeneratePassword = (passlen, upper, lower, symbols, numbers) => {
  let CaptialChars = "QWERTYUIOPASDFGHJKLZXCVBNM";
  let SmallChars = "qwertyuiopasdfghjklzxcvbnm";
  let symbolsChars = "!@#$%^&*()_+}{][|";
  let numbersChar = "0123456789";

  let password = "";
  let allowedChars = "";

  allowedChars += upper ? CaptialChars : "";
  allowedChars += lower ? SmallChars : "";
  allowedChars += symbols ? symbolsChars : "";
  allowedChars += numbers ? numbersChar : "";

  for (let i = 0; i < passlen; i++) {
    let randomValue = Math.floor(Math.random() * allowedChars.length);
    password += allowedChars[randomValue];
  }

  return password;
};

function Generate() {
  let password = GeneratePassword(
    passwordLength,
    UpperCase,
    LowerCase,
    Symbols,
    Numbers,
  );

  Password.value = `${password}`;
}

function CopyPass(){
    Password.select();
    document.execCommand("copy");
}
