export function safeMediaType(type){return /^(image\/(png|jpeg|webp|gif|avif|heic|heif|bmp)|video\/(mp4|webm|quicktime|ogg|x-m4v)|audio\/(mpeg|mp4|wav|x-wav|webm|ogg|aac|flac|x-m4a))$/i.test(type)}
export function validDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T00:00:00Z');return Number.isFinite(+d)&&d.toISOString().slice(0,10)===s}
