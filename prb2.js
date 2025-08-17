for (row = 1; row <= 5; row++) {
  str = "";
  for (col = 1; col <= 5; col++) {
    if (
      row === col ||
      row === 5 ||
      col === 1 ||
      row === 1 ||
      col === 5 ||
      (row === 4 && col === 4) ||
      (row === 4 && col === 2) ||
      (row === 2 && col === 4)
    ) {
      str += "* ";
    } else {
      str += "  ";
    }
  }

  console.log(str);
}
