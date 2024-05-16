export type ApplyMaskType = {
  value: string;
  mask: string;
};

export const applyMask = ({ value, mask }: ApplyMaskType): string => {
  console.log({ value, mask });

  if (!value || !mask) return value;

  let valorMascarado = '';
  let valorIndex = 0;

  for (let i = 0; i < mask.length; i++) {
    const maskChar = mask[i];

    if (maskChar === '#') {
      if (valorIndex < value.length) {
        valorMascarado += value[valorIndex];
        valorIndex++;
      } else {
        // Se o valor acabar antes da máscara, adicionamos um espaço em branco
        valorMascarado += ' ';
      }
    } else {
      valorMascarado += maskChar;
    }
  }

  return valorMascarado;
};
