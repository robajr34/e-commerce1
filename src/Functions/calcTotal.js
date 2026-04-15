export default function calcTotal(a) {
  const t = a.map(b => b.price * b.quantity).reduce((acc, elem)=> acc + elem, 0)
  return t
}
