console.log("Hi I am connected");
var input1;
var input2;
var solutionElement = document.getElementById("solution");
var inputFieldElement1 = document.getElementById("input1");
inputFieldElement1.addEventListener("input", function () {
		input1 = Number(this.value);
		console.log(input1)

var inputFieldElement2 = document.getElementById("input2");
inputFieldElement2.addEventListener("input", function () {
		input2 = Number(this.value);
		console.log(input2)
		output1 = input1 + input2;
		console.log(output1);
		solutionElement.textContent = input1 + input2;
})
