


function Common(arr) {

  let prefix = arr[0]; 

  for (let i = 1; i < arr.length; i++) { 
    let word = arr[i];
    let j = 0;
    
    for (j = 0; j < prefix.length && j < word.length; j++) {
      if (prefix[j] !== word[j]) {
        
        break;
      }
    }

    prefix = prefix.slice(0, j); 
  }

  return prefix;
}

console.log(Common(["flower", "flow", "flight"])); 
console.log(Common(["dog", "racecar", "car"]));    

 






