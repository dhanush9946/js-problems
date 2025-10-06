let arr1=[1,3,5,8];
let arr2=[45,356,3,7];
let k=0;
for(let i=0;i<arr1.length;i++){
  for(let j=0;j<arr2.length;j++){
    if(arr1[i]===arr2[j]){
    k= arr1[i];
    }
  }  
}
console.log(k)

