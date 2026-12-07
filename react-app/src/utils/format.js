export const money = amount => `Bs ${amount.toFixed(2)}`
export const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export const orderNumber = value => value == null ? '' : `LIL-${String(value).padStart(6, '0')}`
export const photoUrl = photo => `${import.meta.env.BASE_URL}images/${photo}.webp`
