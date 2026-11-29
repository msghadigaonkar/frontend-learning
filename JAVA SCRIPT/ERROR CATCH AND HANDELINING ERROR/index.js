let a = prompt('enter a first number')

let b = prompt('enter a sec no')
if (isNaN(a) || isNaN(b)) {
    throw SyntaxError("sorry this is not allowed"); // use for creating a custom error

}
let sum = parseInt(a) + parseInt(b)
function main() {
    let x = 1;
    try {
        console.log(sum * x);
        return true
    } catch (error) {
        console.log('Error aa gaya bhais');  //this is called error handeling in js 
        return false
    } finally {
        console.log('file are also closed'); // bcz of finally console statement run ho
        //  rahi hai nahi to return false ke bad ka code execute nahi hota bhai....

    }

}
let c = main()