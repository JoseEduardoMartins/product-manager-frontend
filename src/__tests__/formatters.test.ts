import { formatMoney } from '@/utils/formatters/number-formatter';
import { applyMask } from '@/utils/formatters/string-formatter';
import { capitalizeName, phoneField } from '@/utils/validators/user-fields';

describe('formatMoney', () => {
  it('formata em reais, inclusive zero', () => {
    expect(formatMoney(299.9)).toBe('R$\u00a0299,90');
    expect(formatMoney(0)).toBe('R$\u00a00,00');
    expect(formatMoney(null)).toBe('');
  });
});

describe('capitalizeName', () => {
  it('separa por espaço (antes juntava com vírgula) e ignora espaços extras', () => {
    expect(capitalizeName('  josé   da silva ')).toBe('José Da Silva');
  });
});

describe('telefone', () => {
  it('máscara gera 11 dígitos aceitos pelo schema', () => {
    const masked = applyMask({ value: '48999990000', mask: '(##) #####-####' });
    expect(masked).toBe('(48) 99999-0000');
    expect(phoneField.safeParse(masked).success).toBe(true);
    expect(phoneField.safeParse('(48) 9999').success).toBe(false);
  });
});

describe('data de nascimento', () => {
  it('vazia mostra mensagem em português', async () => {
    const { birthdateField } = await import('@/utils/validators/user-fields');
    const result = birthdateField.safeParse('');
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe(
      'Campo de preenchimento obrigatório'
    );
  });
});
