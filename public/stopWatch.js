let themeTextData = [];
async function pageInt(){
	modeFlag = false;	//0:虎の門、1:取ノ門
	const res = await fetch('/api/sheet');
	themeTextData = await res.json();

	console.log(themeTextData);
	console.log(themeTextData[0][0]);
}

function themeInt(){
	themeNo = -1;
}

function themeChange(xxx){
	themeNo += xxx;
    document.getElementById("themeText").innerHTML = themeTextData[themeNo][0].replace(/\r?\n/g, '<br>');
}

function modeChange(){
	if(modeFlag){
		document.getElementById("individual").style.display = "block";
		document.getElementById("team").style.display = "None";
		modeFlag = false;
		activeColor()
	}else{
		document.getElementById("individual").style.display = "None";
		document.getElementById("team").style.display = "block";
		modeFlag = true;
		activeColor()
	}
}

function dispTime(xxx) {
	var MMMM = new Date(xxx).getMinutes();
	var SSSS = new Date(xxx).getSeconds();

	var temp = fillZero(MMMM,2) + ":" + fillZero(SSSS,2);
	return temp;
}

function fillZero(number, digits) {
    var zeros = new Array(digits + 1).join('0');
    return (zeros + number).slice(-digits);
}