var skarm;

// trig i grader
function sin(x) {
  return Math.sin(x * Math.PI / 180);
}
function cos(x) {
  return Math.cos(x * Math.PI / 180);
}
function tan(x) {
  return Math.tan(x * Math.PI / 180);
}

function start() {
  skarm = document.getElementById("screen");
  var knappar = document.getElementsByTagName("button");
  for (var i = 0; i < knappar.length; i++) {
    knappar[i].onclick = klick;
  }
}

function klick() {
  var v = this.dataset.v;

  if (skarm.value == "Fel") {
    skarm.value = "";
  }

  if (v == "C") {
    skarm.value = "";
  }
  else if (v == "⌫") {
    skarm.value = skarm.value.slice(0, -1);
  }
  else if (v == "=") {
    rakna();
  }
  else if (v == "sin" || v == "cos" || v == "tan" || v == "√") {
    skarm.value = skarm.value + v + "(";
  }
  else {
    skarm.value = skarm.value + v;
  }
}

function rakna() {
  var uttryck = skarm.value;

  uttryck = uttryck.replaceAll("e", "Math.E");
  uttryck = uttryck.replaceAll("π", "Math.PI");
  uttryck = uttryck.replaceAll("÷", "/");
  uttryck = uttryck.replaceAll("×", "*");
  uttryck = uttryck.replaceAll("^", "**");
  uttryck = uttryck.replaceAll("√", "Math.sqrt");
  uttryck = uttryck.replaceAll("%", "/100");

  try {
    var svar = eval(uttryck);
    if (isNaN(svar) || svar == Infinity || svar == -Infinity) {
      skarm.value = "Fel";
    } else {
      skarm.value = Math.round(svar * 10000000000) / 10000000000;
    }
  } catch (fel) {
    skarm.value = "Fel";
  }
}

window.onload = start;
