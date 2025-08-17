for (row = 5; row >= 1; row--) {
  str = "";
  for (col = 1; col >= row; col++) {
    str += " ";
  }
    for (star = 1; star <= row; star--) {
    if (row === col || row === 5 || col === 1) {
      str += "* ";
    } else {
      str += "  ";
    }
  }

  console.log(str);
}
