//SECTION (A)

// 1) 
   console.log(typeof null)
   => "object"

// 2) 
   console.log([] == false);
   => true;

// 3) 
   console.log("5" + 2);
   =>"52"

// 4) 
   console.log("5" - 2);
   =>3

// 5) 
   console.log(Boolean(""));
   =>false

// 6) 
   console.log(Boolean("0"));
   =>true

// 7) 
   console.log(0 === -0)
   =>true

// 8) 
   console.log(NaN === NaN)
   =>false

// 9) 
   console.log(Number("10px"));
   =>NaN

// 10) 
   console.log(1+true+"2");
   =>"22"


//SECTION (B)

// 1) 
   let n  = "100";
   n = parseInt(n);
   console.log(n+20);
   =>120;

// 2) 
   let x = 25 ,y = 30;
   [x,y] = [y,x];
   console.log(x,y);
   =>30,25

// 3) 
   function isTruthy(value) {
   return value ? true : false;
   }
   console.log(isTruthy(2));
   =>true
   console.log(isTruthy(0));
   =>false


// 4) 
   let age = "25";
   if (age >= 18) {
      console.log("Adult");
   }else{
      console.log("Minor");
   }
   =>25("Adult")
   =>13("Minor")


//SECTION (C)

// 1) 
   const sum =(a,b) =>{
   return a+b;
   };
   console.log(sum(10,30));
   =>40


// 2) 
   const areaOfCircle = r =>
   Number((Math.PI * r * r).toFixed(2));
   console.log(areaOfCircle(5));
   =>78.54


// 3) 
   const toUpperCaseFirst = str =>
   str ? str[0].toUpperCase() + str.slice(1) : "";
   console.log(toUpperCaseFirst("papumaibam"));
   =>Papumaibam


// 4) 
   function lastDigit(n){
   const str = Math.abs(n).toString();
   return Number(str.slice(-1));
   }
   console.log(lastDigit(456));
   =>6
   console.log(lastDigit(-2));
   =>2

// 5) 
   function isEven(n){
   if(n % 2 === 0){
      return true;
   }else{
      return false;
   }
   }
   console.log(isEven(4));
   => true
   console.log(isEven(5));
   =>false


// 6)
   function compare(a,b){
      return a>b ? "a>b" : a<b ? "a<b" :"equal";
   }
   console.log(compare(3,1));
   =>"a>b"
   console.log(compare(2,5));
   =>"a<b"
   console.log(compare(2,2));
   =>"equal"
