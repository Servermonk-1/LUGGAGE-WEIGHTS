function checkLuggage(){
	let luggage = luggageInput.value;
	let luggageResult  = result ;
	if (luggage<= 19) {
		luggageResult.innerHTML = "The luggage is Underweight";
		luggageResult.style.color = "#451";
	}
	else if (luggage >= 20 && luggage<= 30) {
		luggageResult.innerHTML = "The luggage is Allowed"
	} else if (luggage > 30) {
		luggageResult.innerHTML = "🔥 The Luggage is Overweight";
		luggageResult.style.color = "#d00000";
	} else{
		luggageResult.innerHTML = "Your Luggage can't be here";
	}
}