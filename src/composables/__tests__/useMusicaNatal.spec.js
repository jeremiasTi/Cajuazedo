import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { reiniciarMusicaNatal, useMusicaNatal } from '@/composables/useMusicaNatal';

/** AudioContext mínimo: conta osciladores criados e ignora o resto. */
function instalarAudioFalso() {
  const criados = { osciladores: 0, contextos: [] };
  const param = () => ({
    value: 0,
    setValueAtTime() {},
    linearRampToValueAtTime() {},
    exponentialRampToValueAtTime() {},
    cancelScheduledValues() {},
    setTargetAtTime() {},
  });
  const no = () => {
    const self = { connect: (destino) => destino ?? self, disconnect() {}, gain: param() };
    return self;
  };
  class ContextoFalso {
    currentTime = 0;
    sampleRate = 8000;
    constructor() {
      criados.contextos.push(this);
    }
    destination = no();
    resume = vi.fn();
    suspend = vi.fn();
    createGain = no;
    createConvolver = no;
    createBiquadFilter = () => ({ ...no(), frequency: param() });
    createStereoPanner = () => ({ ...no(), pan: param() });
    createBuffer(canais, tamanho) {
      return { getChannelData: () => new Float32Array(tamanho) };
    }
    createOscillator() {
      criados.osciladores += 1;
      return { ...no(), type: '', frequency: param(), detune: param(), start() {}, stop() {} };
    }
  }
  vi.stubGlobal('AudioContext', ContextoFalso);
  window.AudioContext = ContextoFalso;
  return criados;
}

describe('useMusicaNatal', () => {
  beforeEach(() => {
    localStorage.clear();
    reiniciarMusicaNatal();
  });
  afterEach(() => {
    reiniciarMusicaNatal();
    vi.unstubAllGlobals();
    delete window.AudioContext;
  });

  it('começa ligada por padrão, mas só toca depois da primeira interação', async () => {
    const criados = instalarAudioFalso();
    const { silenciada, tocando, iniciarNaPrimeiraInteracao } = useMusicaNatal();
    const cancelar = iniciarNaPrimeiraInteracao();

    expect(silenciada.value).toBe(false);
    expect(tocando.value).toBe(false);

    document.dispatchEvent(new Event('click'));

    expect(tocando.value).toBe(true);
    expect(criados.osciladores).toBeGreaterThan(0);
    cancelar();
  });

  it('o botão silencia, para a música e lembra a escolha', () => {
    instalarAudioFalso();
    const musica = useMusicaNatal();

    musica.alternar(); // silencia
    expect(musica.silenciada.value).toBe(true);
    expect(musica.tocando.value).toBe(false);
    expect(localStorage.getItem('cajutec:musica-natal')).toBe('off');

    musica.alternar(); // volta a tocar
    expect(musica.silenciada.value).toBe(false);
    expect(musica.tocando.value).toBe(true);
    expect(localStorage.getItem('cajutec:musica-natal')).toBe('on');
  });

  it('ao sair da aba o volume desce devagar e só depois pausa; ao voltar, retoma', () => {
    vi.useFakeTimers();
    const criados = instalarAudioFalso();
    const { iniciarNaPrimeiraInteracao } = useMusicaNatal();
    const cancelar = iniciarNaPrimeiraInteracao();
    document.dispatchEvent(new Event('click'));
    const contexto = criados.contextos[0];

    const escondida = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(contexto.suspend).not.toHaveBeenCalled(); // nada de corte seco

    vi.advanceTimersByTime(2000);
    expect(contexto.suspend).toHaveBeenCalledTimes(1);

    escondida.mockReturnValue(false);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(contexto.resume).toHaveBeenCalled();
    cancelar();
    vi.useRealTimers();
  });

  it('não toca na primeira interação se o visitante já tinha silenciado', () => {
    localStorage.setItem('cajutec:musica-natal', 'off');
    reiniciarMusicaNatal();
    const criados = instalarAudioFalso();
    const { silenciada, tocando, iniciarNaPrimeiraInteracao } = useMusicaNatal();
    const cancelar = iniciarNaPrimeiraInteracao();

    document.dispatchEvent(new Event('click'));

    expect(silenciada.value).toBe(true);
    expect(tocando.value).toBe(false);
    expect(criados.osciladores).toBe(0);
    cancelar();
  });
});
