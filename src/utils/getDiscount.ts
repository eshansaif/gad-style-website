

export default function getDiscount(type : string,price : number,dis_amount : number) {
  if(type === 'amount'){
    return (price - dis_amount).toFixed(2);
  } 
  return Math.ceil(price - (price * dis_amount / 100)).toFixed(2);
}
