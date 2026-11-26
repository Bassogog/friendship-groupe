export const PHONE = '237697096703'
export const EMAIL = 'deffotongfo@gmail.com'

export function wa(subject) {
  const text = subject
    ? `Bonjour, je souhaite : ${subject}.`
    : 'Bonjour, je voudrais des informations sur Friendship Group.'
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`
}

export function waMessage(text) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`
}
