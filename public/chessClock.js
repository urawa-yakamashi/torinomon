
// データを吐き出して初期数値を変える

// 初期の残り時間を設定する
function chessClockInt() {
	startTime = new Array(4);
	startTime[0] = 360000;
	startTime[1] = 30000;
	startTime[2] = 120000;
	startTime[3] = 120000;

	timeToraL = startTime[0];
	timeToraR = startTime[1];
	timeA = startTime[2];
	timeB = startTime[3];

	//タイマーが動いているか
	busyA = false;
	busyB = false;

	timerToraL = null;
	timerToraR = null;
	timerA = null;
	timerB = null;

	//どちらの手か
	turn = 0;	//0:A,1:B
	
	//黄色になるタイミング
	cautionTimeAllotted = 15000;
	cautionTimeTora = 30000;
	cautionTimeTori = 60000;

	safeColor = "#76f400";

	//色変え
	activeColor();

	document.getElementById('startI').disabled = false;
	document.getElementById('stopI').disabled = false;
	document.getElementById('startToraR').disabled = false;
	document.getElementById('stopToraR').disabled = false;
	document.getElementById('startI').style.display = 'inline-block';
	document.getElementById('stopI').style.display = 'none';
	document.getElementById('startToraR').style.display = 'inline-block';
	document.getElementById('stopToraR').style.display = 'none';

	document.getElementById('startT').disabled = false;
	document.getElementById('stopT').disabled = false;
	document.getElementById('startT').style.display = 'inline-block';
	document.getElementById('stopT').style.display = 'none';

	document.getElementById("minus1m").disabled = false;
	document.getElementById("minus10s").disabled = false;
	document.getElementById("minus1s").disabled = false;

	nowDisp();
}

function changeClickPoss() {
	//秒読み用
	//ＡＢフラグチェンジ
	if ( turn == 0 ) {
		turn = 1;
		if ( timeB > 0 ) {
			buttonSetActive()
			if( timeB <= cautionTimeTori){
				cautionColor();
			} else {
				activeColor();
			}
		} else { 
			buttonSetInvalid();
			timeUpColor();
		}

	} else {
		turn = 0;
		if ( timeA > 0 ) {
			buttonSetActive()
			if( timeA <= cautionTimeTori){
				cautionColor();
			} else {
				activeColor();
			}
		} else { 
			buttonSetInvalid();
			timeUpColor();
		}
	}

	//ＡからBのターンに切り替える
	if ( busyA ) {
		busyA = 0;
		busyB = 1;
		clearInterval(timerA);
		if ( timeB > 0 ) {
			timerB = setInterval(countDown,1000);
		} 

	//BからAのターンに切り替える
	} else if ( busyB ){
		busyA = 1;
		busyB = 0;
		clearInterval(timerB);
		if ( timeA > 0 ) {
			timerA = setInterval(countDown,1000);
		}
	}
}

function changePlusClickPoss(){
	NowTimeSet(15)
	changeClickPoss()
}


//スタートボタンを押した時の動作
function startClickPoss(side) {
	if(modeFlag){
		//止まっていたので動かす
		//両方止まっていた
		if ( turn == 0 ) {
			busyA = true;
			busyB = false;
			timerA = setInterval(countDown,1000);
		}
		if ( turn == 1 ) {
			busyA = false;
			busyB = true;
			timerB = setInterval(countDown,1000);
		}
		document.getElementById('startT').style.display = 'none';
		document.getElementById('stopT').style.display = 'inline-block';
		document.getElementById('reset').disabled = false;
	}else{
		if(side == 'right'){
			timerToraR = setInterval(countDown,1000,'right');
			document.getElementById('startToraR').style.display = 'none';
			document.getElementById('stopToraR').style.display = 'inline-block';
			document.getElementById('resetToraR').disabled = false;
		}else{
			timerToraL = setInterval(countDown,1000,'left');
			timerToraR = setInterval(countDown,1000,'right');
			document.getElementById('startI').style.display = 'none';
			document.getElementById('stopI').style.display = 'inline-block';
			document.getElementById('resetI').disabled = true;
			document.getElementById('startToraR').style.display = 'none';
			document.getElementById('stopToraR').style.display = 'inline-block';
			document.getElementById('resetToraR').disabled = true;
		}
	}
}

//ストップボタンを押した時の動作
function stopClickPoss(side) {
	if(modeFlag){
		if ( busyA ) {
			clearInterval(timerA);
			busyA = 0;
		}
		//Ｂが稼働中ならば停止時刻保持
		if ( busyB ) {
			clearInterval(timerB);
			busyB = 0;
		}
		document.getElementById('startT').style.display = 'inline-block';
		document.getElementById('stopT').style.display = 'none';
		document.getElementById('resetT').disabled = false;
	}else{
		if(side == 'right'){
			clearInterval(timerToraR);
			document.getElementById('startToraR').style.display = 'inline-block';
			document.getElementById('stopToraR').style.display = 'none';
			document.getElementById('resetToraR').disabled = false;
		}else{
			clearInterval(timerToraL);
			clearInterval(timerToraR);
			document.getElementById('startI').style.display = 'inline-block';
			document.getElementById('stopI').style.display = 'none';
			document.getElementById('resetI').disabled = false;
			document.getElementById('startToraR').style.display = 'inline-block';
			document.getElementById('stopToraR').style.display = 'none';
			document.getElementById('resetToraR').disabled = false;
		}
	}
}

function resetClickPoss(side) {
	if(modeFlag){
		chessClockInt();
		clearInterval(timerA);
		clearInterval(timerB);
	}else{
		if(side == 'right'){
			startTime[1] = 30000;
			timeToraR = startTime[1];
			clearInterval(timerToraR);
			timerToraR = null;
			document.getElementById('startToraR').disabled = false;
			document.getElementById('stopToraR').disabled = false;
			document.getElementById('startToraR').style.display = 'inline-block';
			document.getElementById('stopToraR').style.display = 'none';
			activeColor('right');
		}else{
			chessClockInt();
			clearInterval(timerToraL);
			clearInterval(timerToraR);
		}
	}
}

//タイマーのカウントダウンの制御
function countDown(side){
	if(modeFlag){
		if ( busyA ) {
			timeA -= 1000;
			nowDisp();
			if(timeA <= cautionTimeTori && timeA > 0){
				cautionColor();
			}else if(timeA == 0){
				clearInterval(timerA);
				buttonSetInvalid();
				timeUpColor();
			}
		}
		if ( busyB ){
			timeB -= 1000;
			nowDisp();
			if(timeB <= cautionTimeTori && timeB > 0){
				cautionColor();
			}else if(timeB == 0){
				clearInterval(timerB);
				buttonSetInvalid();
				timeUpColor();
			}
		}
	}else{
		switch(side){
			case 'left':
				timeToraL -= 1000;
				nowDisp();
				if(timeToraL <= cautionTimeTora && timeToraL > 0){
					cautionColor('left');
				}else if(timeToraL == 0){
					clearInterval(timerToraL);
					document.getElementById('stopI').disabled = true;
					document.getElementById('resetI').disabled = false;
					timeUpColor('left');
				}
				break;
			
			case 'right':
				timeToraR -= 1000;
				nowDisp();
				if(timeToraR <= cautionTimeAllotted && timeToraR > 0){
					cautionColor('right');
				}else if(timeToraR == 0){
					clearInterval(timerToraR);
					document.getElementById('stopToraR').disabled = true;
					document.getElementById('resetToraR').disabled = false;
					timeUpColor('right');
				}
				break;

		}


		
	}
}

function buttonSetActive(){
	document.getElementById("minus1m").disabled = false;
	document.getElementById("minus10s").disabled = false;
	document.getElementById("minus1s").disabled = false;
	document.getElementById('stopT').disabled = false;
	document.getElementById('startT').disabled = false;
}

function buttonSetInvalid(){
	document.getElementById("minus1m").disabled = true;
	document.getElementById("minus10s").disabled = true;
	document.getElementById("minus1s").disabled = true;
	document.getElementById('startT').disabled = true;
	document.getElementById('stopT').disabled = true;
	document.getElementById('resetT').disabled = false;
}

//タイマーの背景色
function activeColor(side) {
	if(modeFlag){
		if ( turn == 0 ) {
			//Aへ変更
			document.getElementById("dispAWrap").style.backgroundColor = safeColor;
			document.getElementById("dispBWrap").style.backgroundColor = "";
		} else {
			document.getElementById("dispAWrap").style.backgroundColor = "";
			document.getElementById("dispBWrap").style.backgroundColor = safeColor;
		}
	}else {
		if(side == 'right'){
			document.getElementById("dispToraRWrap").style.backgroundColor = safeColor;
		}
		document.getElementById("dispToraLWrap").style.backgroundColor = safeColor;
		document.getElementById("dispToraRWrap").style.backgroundColor = safeColor;
	}
}

function cautionColor(side) {
	if(modeFlag){
		if ( turn == 0 ) {
			//Aへ変更
			document.getElementById("dispAWrap").style.backgroundColor = "yellow";
			document.getElementById("dispBWrap").style.backgroundColor = "";
	
		} else {
			document.getElementById("dispAWrap").style.backgroundColor = "";
			document.getElementById("dispBWrap").style.backgroundColor = "yellow";
		}
	} else {
		switch(side){
			case 'left':
				document.getElementById("dispToraLWrap").style.backgroundColor = "yellow";
				break;
			case 'right':
				document.getElementById("dispToraRWrap").style.backgroundColor = "yellow";
				break;
		}
	}
}

function timeUpColor(side) {
	if(modeFlag){
		if ( turn == 0 ) {
			//Aへ変更
			document.getElementById("dispAWrap").style.backgroundColor = "Red";
			document.getElementById("dispBWrap").style.backgroundColor = "";
		} else {
			document.getElementById("dispAWrap").style.backgroundColor = "";
			document.getElementById("dispBWrap").style.backgroundColor = "Red";
		}
	} else {
		switch(side){
			case 'left':
				document.getElementById("dispToraLWrap").style.backgroundColor = "Red";
				break;
			case 'right':
				document.getElementById("dispToraRWrap").style.backgroundColor = "Red";
				break;
		}		
	}
}

function nowDisp() {
	//とりあえず表示（リセット時など）
	document.getElementById("dispToraL").innerHTML = dispTime( timeToraL );
	document.getElementById("dispToraR").innerHTML = dispTime( timeToraR );
	document.getElementById("dispA").innerHTML = dispTime( timeA );
	document.getElementById("dispB").innerHTML = dispTime( timeB );
}

function NowTimeSet(xxx) {
	var temp = xxx * 1000;
	if(modeFlag){
		if(turn == 0) {
			timeA += temp;
			if ( timeA <= 0 ) {
				timeA = 0;
				nowDisp();
				buttonSetInvalid()
				clearInterval(timerA);
				timeUpColor();
			} else {
				buttonSetActive();
				nowDisp();
				if( timeA <= cautionTimeTori){
					cautionColor();
				} else {
					activeColor();
				}				
			}
		}else{
			timeB += temp;
			if ( timeB <= 0 ) {
				timeB = 0;
				nowDisp();
				buttonSetInvalid();
				clearInterval(timerB);
				timeUpColor();
			} else {
				buttonSetActive();
				nowDisp();
				if( timeB <= cautionTimeTori){
					cautionColor();
				} else {
					activeColor();
				}		
			}
		}
	}else {
		timeToraL += temp;
		if ( timeToraL <= 0 ) {
			timeToraL = 0;
			nowDisp();
			document.getElementById("minus1m").disabled = true;
			document.getElementById("minus10s").disabled = true;
			document.getElementById("minus1s").disabled = true;
			document.getElementById('startI').disabled = true;
			document.getElementById('stopI').disabled = true;
			document.getElementById('resetI').disabled = false;
			document.getElementById('resetToraR').disabled = false;
			clearInterval(timerToraL);
			timeUpColor();

		} else {
			document.getElementById("minus1m").disabled = false;
			document.getElementById("minus10s").disabled = false;
			document.getElementById("minus1s").disabled = false;
			document.getElementById('stopI').disabled = false;
			document.getElementById('startI').disabled = false;
			nowDisp();
		}
	}
}